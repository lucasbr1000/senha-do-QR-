from flask import Flask, render_template, request, jsonify
app = Flask(__name__)

senhas_cadastradas = set()
senha_correta = "1234"  # exemplo

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/verificar", methods=["POST"])
def verificar():
    global senhas_cadastradas
    data = request.get_json()
    senha = data.get("senha")

    if senha == senha_correta:
        return jsonify({"status": "ok"})
    elif senha in senhas_cadastradas:
        return jsonify({"status": "erro", "msg": "Senha já cadastrada! Escolha outra."})
    else:
        senhas_cadastradas.add(senha)
        return jsonify({"status": "erro", "msg": "Senha incorreta."})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
