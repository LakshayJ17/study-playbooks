/* Lab 11 · Race conditions: plain int vs AtomicInteger vs synchronized

What it shows: count++ is three steps (read, add, write), so threads lose updates on a plain or
               volatile int; synchronized, AtomicInteger, LongAdder and ConcurrentHashMap.merge
               always give the right total.
Run it:  java 11_race_condition.java
Needs:   Java 17 or newer, the free JDK
*/
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.LongAdder;
import java.util.function.IntSupplier;

public class RaceCondition {
    static final int THREADS = 4;
    static final int PER_THREAD = 500_000;
    static final int EXPECTED = THREADS * PER_THREAD;

    // The shared counters, one per experiment
    static int plain = 0;
    static volatile int volatileCount = 0;
    static int lockedCount = 0;
    static final Object LOCK = new Object();
    static final AtomicInteger atomic = new AtomicInteger();
    static final LongAdder adder = new LongAdder();
    static final ConcurrentHashMap<String, Integer> mapGetPut = new ConcurrentHashMap<>();
    static final ConcurrentHashMap<String, Integer> mapMerge = new ConcurrentHashMap<>();

    public static void main(String[] args) throws Exception {
        replayByHand();

        System.out.println();
        System.out.println("Part 2: " + THREADS + " real threads, each adds 1 to a shared counter " + PER_THREAD + " times");
        System.out.println("Expected total: " + EXPECTED);
        System.out.println("(Wrong totals and times change from run to run; the yes/no for the safe ones never does.)");
        report("plain int", () -> plain++, () -> plain);
        report("volatile int", () -> volatileCount++, () -> volatileCount);
        report("synchronized", () -> { synchronized (LOCK) { lockedCount++; } }, () -> lockedCount);
        report("AtomicInteger", atomic::incrementAndGet, atomic::get);
        report("LongAdder", adder::increment, adder::intValue);

        System.out.println();
        System.out.println("Part 3: a thread-safe map does not make a get-then-put safe");
        mapGetPut.put("hits", 0);
        report("map get+put", () -> mapGetPut.put("hits", mapGetPut.get("hits") + 1), () -> mapGetPut.get("hits"));
        report("map.merge", () -> mapMerge.merge("hits", 1, Integer::sum), () -> mapMerge.get("hits"));

        System.out.println();
        System.out.println("Why the safe ones work:");
        System.out.println("  synchronized   only one thread at a time runs the read-add-write");
        System.out.println("  AtomicInteger  a compare-and-set loop: write only if nobody changed the value meanwhile");
        System.out.println("  LongAdder      threads that collide add into separate cells, summed when you read");
        System.out.println("  map.merge      the whole read-add-write happens inside the map, atomically for that key");
        System.out.println("  volatile only makes writes visible to other threads; it does not make ++ atomic");
    }

    // Part 1: the lost update, step by step, with no real threads (same result every run)
    static void replayByHand() {
        System.out.println("Part 1: one bad interleaving of count++, replayed by hand");
        int count = 0;           // the shared variable in memory
        int t1, t2;              // each thread's own copy (a CPU register)
        t1 = count;     System.out.println("  T1 reads  count -> its copy is " + t1);
        t2 = count;     System.out.println("  T2 reads  count -> its copy is " + t2);
        t1 = t1 + 1;    System.out.println("  T1 adds 1 -> its copy is " + t1);
        t2 = t2 + 1;    System.out.println("  T2 adds 1 -> its copy is " + t2);
        count = t1;     System.out.println("  T1 writes count = " + count);
        count = t2;     System.out.println("  T2 writes count = " + count);
        System.out.println("Two increments ran, but count is " + count + ", not 2: one update was lost.");
    }

    // Start all threads at the same moment, let each run the increment PER_THREAD times, then check
    static void report(String name, Runnable increment, IntSupplier total) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(THREADS);
        CountDownLatch startGun = new CountDownLatch(1);
        List<Future<?>> jobs = new ArrayList<>();
        for (int t = 0; t < THREADS; t++) {
            jobs.add(pool.submit(() -> {
                startGun.await();                      // wait so that all threads really overlap
                for (int i = 0; i < PER_THREAD; i++) {
                    increment.run();
                }
                return null;
            }));
        }
        long t0 = System.nanoTime();
        startGun.countDown();
        for (Future<?> job : jobs) {
            job.get();                                 // wait for every thread to finish
        }
        long ms = (System.nanoTime() - t0) / 1_000_000;
        pool.shutdown();

        int got = total.getAsInt();
        String correct = got == EXPECTED ? "yes" : "no";
        System.out.printf("  %-14s total correct? %-3s  got %d, lost %d, took %d ms%n",
                name, correct, got, EXPECTED - got, ms);
    }
}
