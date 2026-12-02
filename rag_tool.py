from sentence_transformers import SentenceTransformer
import chromadb


# Load the same embedding model used in create_database.py
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

# Connect to the saved ChromaDB database
client = chromadb.PersistentClient(path="chroma_db")
collection = client.get_collection(name="research_documents")


def search_document(question, top_k=3):
    # Convert the user's question into an embedding
    q_emb = embedding_model.encode(question).tolist()

    # Find the most relevant document chunks
    total_documents = collection.count()

    if total_documents == 0:
        return "The database is empty. Run create_database.py first."

    results = collection.query(
        query_embeddings=[q_emb],
        n_results=min(top_k, total_documents),
        include=["documents", "distances"]
    )
    # Print the distances and matching chunks
    print("Distances:", results["distances"][0])
    print("Retrieved chunks:", results["documents"][0])
    documents = results["documents"][0]

    if not documents:
        return "No relevant information was found."

    return "\n\n".join(
        f"Retrieved chunk {i + 1}:\n{document}"
        for i, document in enumerate(documents)
    )


if __name__ == "__main__":
    question = input("Enter your question about the PDF: ")
    answer = search_document(question)

    print("\nRetrieved information:\n")
    print(answer)