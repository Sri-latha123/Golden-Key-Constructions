from pypdf import PdfReader
from sentence_transformers import SentenceTransformer
import chromadb
from pathlib import Path

# 1. Read the PDF
pdf_path = Path("documents/research_paper.pdf")

if not pdf_path.exists():
    raise FileNotFoundError(
        f"PDF not found: {pdf_path}"
    )

reader = PdfReader(str(pdf_path))

text = ""

for page in reader.pages:
    page_text = page.extract_text()

    if page_text:
        text += page_text + "\n"

if not text.strip():
    raise ValueError(
        "No text found in the PDF."
    )

print("PDF text extracted successfully!")


# 2. Split the text into chunks
chunk_size = 1000
overlap = 150

chunks = []

for i in range(0, len(text), chunk_size - overlap):
    chunk = text[i:i + chunk_size]

    if chunk.strip():
        chunks.append(chunk)

print(f"Total chunks created: {len(chunks)}")


# 3. Convert chunks into embeddings
model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

embeddings = model.encode(chunks).tolist()

print("Embeddings created successfully!")


# 4. Create or connect to ChromaDB
client = chromadb.PersistentClient(
    path="chroma_db"
)

collection = client.get_or_create_collection(
    name="research_documents"
)


# 5. Clear existing documents
existing = collection.get()

if existing["ids"]: # remove repeating chunks
    collection.delete(ids=existing["ids"])

print("Old documents cleared!")


# 6. Store chunks and embeddings
ids = [
    f"chunk_{i}"
    for i in range(len(chunks))
]

collection.add(
    ids=ids,
    documents=chunks,
    embeddings=embeddings
)

print("Database created successfully!")
print(f"Total documents stored: {len(chunks)}")