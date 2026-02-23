from fastapi import FastAPI, Body
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/calculer")
def calculer(data: dict = Body(...)):
    nom = data['nom']
    prenom = data['prenom']
    age_utilisateur = data['age']
    reponses_questionnaire = data['reponses']

    # Calcul des mensualités
    cout_base = 50
    cout_questions = reponses_questionnaire.count("Oui") * 10
    surcharge_age = 0
    if isinstance(age_utilisateur, int) and age_utilisateur > 65:
        surcharge_age = 0.02 * (age_utilisateur - 65) * cout_base
    cout_total = round(cout_base + cout_questions + surcharge_age, 2)

    return {
        "message": f"Merci, {prenom} {nom}.",
        "age": f"Votre âge : {age_utilisateur} ans",
        "montant": f"Montant estimé des mensualités : {cout_total} €",
        "note": "Cette estimation s'appuie sur le questionnaire précédent, en attendant la vérification de votre dossier complet.",
        "retour": "Retour au formulaire"
    }

app.mount("/", StaticFiles(directory=".", html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8153)