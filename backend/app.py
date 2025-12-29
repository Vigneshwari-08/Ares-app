from flask import Flask, jsonify
from business import get_data

app = Flask(__name__)

@app.route('/')
def hello_world():
    return "Welcome to the Ares App!"

@app.route('/api', methods=['GET'])
def api():
    names = get_data()
    return jsonify({"names": names})

if __name__ == '__main__': 
    app.run(port=8000, host='0.0.0.0', debug=True)
