from flask import Flask, jsonify 
#need to ensure we allow cross origin requests to occur 
#mobile app calls server at port 8080 to get data from this route 
#we need to make sure the server is accepting that request 
from flask_cors import CORS
import json
import os

app = Flask(__name__)
# Allow all origins for mobile app development
# In production, you should specify the exact origins
cors = CORS(app, origins="*", methods=["GET", "POST", "PUT", "DELETE"])

#random test data to test the api 
@app.route("/api/users", methods =['GET'])
def users():
    return jsonify(
        {
            "users":[
                'b',
                'c',
                'd'
            ]
        }
    )

    

if __name__ == "__main__":
    #app.run(debug=True, port=8080)
    app.run(debug=True, host='0.0.0.0', port=8080)
    

# backend api: http://10.128.132.150:8080/api/users