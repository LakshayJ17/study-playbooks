/* Lab 05 · A layered REST API without Spring

What it shows: the controller, service and repository layers of a Spring Boot API,
  built with the JDK's own HTTP server so it runs without Spring, then called
  with HttpClient so you can follow each request through the layers.
Run it:  java 05_layered_api.java
Needs:   Java 17 or newer (the free JDK)
*/
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.regex.*;

public class LayeredApiLab {

    public static void main(String[] args) throws Exception {
        // Wiring by hand. In Spring Boot this is dependency injection: Spring creates
        // each object once and passes it into the next one's constructor.
        ProductRepository repo = new InMemoryProductRepository();
        ProductService service = new ProductService(repo);
        ProductController controller = new ProductController(service);
        System.out.println("Wiring: repository -> service -> controller (constructor injection by hand)");

        // Port 0 means "any free port", so the lab never clashes with another program
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/api/products", controller::handle);
        server.start();
        String base = "http://127.0.0.1:" + server.getAddress().getPort();
        System.out.println("Server started on a free port\n");

        HttpClient client = HttpClient.newHttpClient();
        call(client, "GET", base + "/api/products", null);
        call(client, "GET", base + "/api/products/3", null);
        call(client, "GET", base + "/api/products/99", null);
        call(client, "POST", base + "/api/products", "{\"name\": \"Desk Lamp\", \"price\": 899}");
        call(client, "POST", base + "/api/products", "{\"name\": \"\", \"price\": -5}");
        call(client, "GET", base + "/api/products/4", null);

        server.stop(0);
        System.out.println("Server stopped. Done.");
    }

    static void call(HttpClient client, String method, String url, String body) throws Exception {
        System.out.println(method + " " + URI.create(url).getPath() + (body == null ? "" : "   body " + body));
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create(url));
        if (body == null) b.GET();
        else b.header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString(body));
        HttpResponse<String> res = client.send(b.build(), HttpResponse.BodyHandlers.ofString());
        System.out.println("  -> " + res.statusCode() + " " + res.body() + "\n");
    }
}

// ---------- the data ----------
record Product(long id, String name, int price) {
    String toJson() { return "{\"id\":" + id + ",\"name\":\"" + name + "\",\"price\":" + price + "}"; }
}
record NewProduct(String name, int price) {}       // what a POST body holds (a DTO)

// ---------- repository layer: stores and finds data, no rules ----------
interface ProductRepository {
    List<Product> findAll();
    Optional<Product> findById(long id);
    Product save(NewProduct p);
}

class InMemoryProductRepository implements ProductRepository {
    private final Map<Long, Product> rows = new TreeMap<>();   // stands in for a database table
    private long nextId = 1;

    InMemoryProductRepository() {
        save(new NewProduct("Java Basics (book)", 450));
        save(new NewProduct("SQL Made Simple (book)", 399));
        save(new NewProduct("Wireless Mouse", 699));
    }
    public List<Product> findAll() {
        System.out.println("    [repository] read all rows");
        return List.copyOf(rows.values());
    }
    public Optional<Product> findById(long id) {
        System.out.println("    [repository] look up id " + id);
        return Optional.ofNullable(rows.get(id));
    }
    public Product save(NewProduct p) {
        Product saved = new Product(nextId++, p.name(), p.price());
        rows.put(saved.id(), saved);
        return saved;
    }
}

// ---------- service layer: business rules, knows nothing about HTTP ----------
class ProductNotFoundException extends RuntimeException {
    ProductNotFoundException(long id) { super("Product " + id + " not found"); } }

class ProductService {
    private final ProductRepository repo;

    ProductService(ProductRepository repo) { this.repo = repo; }   // constructor injection

    List<Product> findAll() {
        System.out.println("   [service] list products");
        return repo.findAll();
    }
    Product findById(long id) {
        System.out.println("   [service] find product " + id);
        return repo.findById(id).orElseThrow(() -> new ProductNotFoundException(id));
    }
    Product create(NewProduct p) {
        System.out.println("   [service] create product \"" + p.name() + "\"");
        return repo.save(p);
    }
}

// ---------- controller layer: HTTP in, HTTP out ----------
class ValidationException extends RuntimeException {
    ValidationException(String msg) { super(msg); } }

class ProductController {
    private final ProductService service;

    ProductController(ProductService service) { this.service = service; }

    // Spring routes with @GetMapping and @PostMapping; here we route by hand
    void handle(HttpExchange ex) throws IOException {
        String method = ex.getRequestMethod();
        String path = ex.getRequestURI().getPath();
        System.out.println("  [controller] " + method + " " + path);
        try {
            if (method.equals("GET") && path.equals("/api/products")) {
                List<String> items = new ArrayList<>();
                for (Product p : service.findAll()) items.add(p.toJson());
                send(ex, 200, "[" + String.join(",", items) + "]");
            } else if (method.equals("GET") && path.matches("/api/products/\\d+")) {
                long id = Long.parseLong(path.substring(path.lastIndexOf('/') + 1));   // like @PathVariable
                send(ex, 200, service.findById(id).toJson());
            } else if (method.equals("POST") && path.equals("/api/products")) {
                String json = new String(ex.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
                NewProduct body = parse(json);                                     // like @RequestBody
                validate(body);                                                    // like @Valid
                send(ex, 201, service.create(body).toJson());
            } else {
                send(ex, 404, error(404, "No route for " + method + " " + path));
            }
        } catch (ProductNotFoundException e) {      // the job of @RestControllerAdvice
            send(ex, 404, error(404, e.getMessage()));
        } catch (ValidationException e) {
            send(ex, 400, error(400, e.getMessage()));
        }
    }

    // What @NotBlank on name and @Positive on price check in Spring
    static void validate(NewProduct p) {
        List<String> errors = new ArrayList<>();
        if (p.name() == null || p.name().isBlank()) errors.add("name must not be blank");
        if (p.price() <= 0) errors.add("price must be greater than 0");
        if (!errors.isEmpty()) {
            System.out.println("  [validation] rejected: " + errors);
            throw new ValidationException(String.join(", ", errors));
        }
    }

    // Spring uses the Jackson library to turn JSON into objects; two small patterns are enough here
    static NewProduct parse(String json) {
        Matcher n = Pattern.compile("\"name\"\\s*:\\s*\"([^\"]*)\"").matcher(json);
        Matcher p = Pattern.compile("\"price\"\\s*:\\s*(-?\\d+)").matcher(json);
        return new NewProduct(n.find() ? n.group(1) : null, p.find() ? Integer.parseInt(p.group(1)) : 0);
    }

    static String error(int status, String message) {
        return "{\"status\":" + status + ",\"message\":\"" + message + "\"}";
    }

    static void send(HttpExchange ex, int status, String json) throws IOException {
        byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", "application/json");
        ex.sendResponseHeaders(status, bytes.length);
        try (OutputStream out = ex.getResponseBody()) { out.write(bytes); }
    }
}
