# Lab 38 · The same RAG bot with LangChain
# What: Lab 37's bot built from LangChain parts: a text splitter, OpenAIEmbeddings, a Qdrant vector store, a retriever, a prompt template and a chain joined with |.
# Run: python3 38_langchain_rag.py "your question"   (with no question it uses a sample one)
# Needs: an embedding key, EMBED_API_KEY (a free Gemini key works), and the langchain packages (in requirements.txt).
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-agent-frameworks
import os
import sys
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.documents import Document
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_qdrant import QdrantVectorStore
from langchain_text_splitters import RecursiveCharacterTextSplitter
from openai import APIError

load_dotenv()   # reads the LLM_ and EMBED_ settings from a .env file, if there is one

# A free AI service for the answer. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
llm = ChatOpenAI(model=os.environ.get("LLM_MODEL", "openai/gpt-oss-120b"), api_key=API_KEY,
                 base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"))

# Embeddings. check_embedding_ctx_length=False sends plain text, which services other than OpenAI need.
EMBED_API_KEY = os.environ.get("EMBED_API_KEY", "")
if not EMBED_API_KEY:
    sys.exit("Set EMBED_API_KEY to a free Gemini key (Groq has no embedding models). See the Set up page.")
embeddings = OpenAIEmbeddings(model=os.environ.get("EMBED_MODEL", "gemini-embedding-001"), api_key=EMBED_API_KEY,
                              base_url=os.environ.get("EMBED_BASE_URL", "https://generativelanguage.googleapis.com/v1beta/openai/"),
                              check_embedding_ctx_length=False)

# 1. Load: one Document per handbook file; metadata travels with every chunk cut from it
HANDBOOK = Path(__file__).parent / "data" / "handbook"
docs = [Document(page_content=path.read_text(encoding="utf-8").split("\n", 1)[1], metadata={"file": path.name})
        for path in sorted(HANDBOOK.glob("*.txt"))]

# 2. Split: about 400 characters a chunk, 80 shared with the next, cut at paragraph, line or word breaks first
splitter = RecursiveCharacterTextSplitter(chunk_size=400, chunk_overlap=80)
chunks = splitter.split_documents(docs)
print(f"{len(docs)} files -> {len(chunks)} chunks")

try:
    # 3. Embed and store: one call makes the Qdrant collection, embeds every chunk and upserts it
    store = QdrantVectorStore.from_documents(chunks, embeddings, location=":memory:", collection_name="handbook")
    retriever = store.as_retriever(search_kwargs={"k": 3})

    question = " ".join(sys.argv[1:]) or "What is the refund if I withdraw in July?"
    print("Question:", question)
    for doc, score in store.similarity_search_with_score(question, k=3):
        print(f"  score {score:.3f}  {doc.metadata['file']}: {' '.join(doc.page_content.split())[:60]}...")

    # 4. The chain: retriever -> sources text, question passes through -> prompt -> model -> plain string
    prompt = ChatPromptTemplate.from_messages([
        ("system", "Answer only from the sources. After each fact cite its source like [1]. "
                   "If the sources do not say, reply that the handbook does not say."),
        ("human", "{sources}\n\nQuestion: {question}")])

    def as_sources(found):
        return "\n".join(f'<source id="{n}">\n{doc.page_content}\n</source>' for n, doc in enumerate(found, start=1))

    chain = {"sources": retriever | as_sources, "question": RunnablePassthrough()} | prompt | llm | StrOutputParser()
    print("\nAnswer:", chain.invoke(question))
except APIError as error:
    sys.exit(f"AI service problem: {error.message} (see the Set up page)")
