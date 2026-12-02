import ollama
from rag_tool import search_document

MODEL = "qwen3:1.7b"

question = input("Ask a question: ")

decision = ollama.chat(
    model=MODEL,
    messages=[
        {
            "role": "system",
            "content": """
You are a routing assistant.

Choose RETRIEVE if the question is about the PDF, research paper,
survey, participants, students, college, results, or any detail
that may be mentioned in the document.

Choose DIRECT only for questions unrelated to the document.

Return only one word: RETRIEVE or DIRECT.
"""
        },
        {"role": "user", "content": question}
    ],
    options={"temperature": 0}
)

route = decision["message"]["content"].strip().upper()
print("Selected route:", route)

if "RETRIEVE" in route:
    context = search_document(question, top_k=5)

    print("\n--- RETRIEVED CONTEXT ---")
    print(context)
    print("--- END CONTEXT ---\n")

    response = ollama.chat(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": """
Answer the question using only the retrieved document context.
Do not use general knowledge to fill in missing details.
If the context does not contain the answer, say:
"I couldn't find that information in the retrieved text."
Do not guess or invent facts.
"""
            },
            {
                "role": "user",
                "content": f"""
Question:
{question}

Retrieved document context:
<context>
{context}
</context>
"""
            }
        ],
        options={"temperature": 0}
    )

    print("\nAnswer:")
    print(response["message"]["content"])

else:
    response = ollama.chat(
        model=MODEL,
        messages=[{"role": "user", "content": question}]
    )

    print("\nAnswer:")
    print(response["message"]["content"])