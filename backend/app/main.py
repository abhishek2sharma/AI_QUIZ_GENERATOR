from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random, re

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def generate_mcq(paragraph):
    sentences = re.split(r'[.!?]', paragraph)
    sentences = [s.strip() for s in sentences if len(s.strip().split()) > 4]

    if not sentences:
        return {"error": "Paragraph too small"}

    sentence = random.choice(sentences)
    words = sentence.split()

    index = random.randint(1, len(words) - 2)

    correct = words[index].strip(",.").strip()
    words[index] = "_____"
    question = " ".join(words)

    pool = list(set(re.findall(r"\b[a-zA-Z]+\b", paragraph)))
    pool = [w for w in pool if w.lower() != correct.lower() and len(w) > 3]

    fallback = ["India", "future", "science", "energy", "planet", "nature", "freedom"]
    while len(pool) < 3:
        pool.append(random.choice(fallback))

    wrong = random.sample(pool, 3)

    options = wrong + [correct]
    random.shuffle(options)

    return {
        "question": question,
        "correct": correct,
        "options": options
    }


@app.post("/generate")
def api_generate(data: dict):
    paragraph = data.get("paragraph", "")
    return generate_mcq(paragraph)
