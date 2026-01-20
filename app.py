from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///binus_assets.db'
db = SQLAlchemy(app)

# Model Tabel CRUD
class Facility(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(100), nullable=False)

with app.app_context():
    db.create_all()

# --- ENDPOINT CRUD ---

# 1. READ (Get All)
@app.route('/facilities', methods=['GET'])
def get_facilities():
    all_fac = Facility.query.all()
    return jsonify([{"id": f.id, "name": f.name, "location": f.location} for f in all_fac])

# 2. CREATE
@app.route('/facilities', methods=['POST'])
def add_facility():
    data = request.json
    new_fac = Facility(name=data['name'], location=data['location'])
    db.session.add(new_fac)
    db.session.commit()
    return jsonify({"message": "Facility added!"}), 201

# 3. UPDATE (Poin utama tugasmu)
@app.route('/facilities/<int:id>', methods=['PUT'])
def update_facility(id):
    fac = Facility.query.get(id)
    if not fac: return jsonify({"message": "Not found"}), 404
    
    data = request.json
    fac.name = data.get('name', fac.name)
    fac.location = data.get('location', fac.location)
    db.session.commit()
    return jsonify({"message": "Facility updated successfully!"})

# 4. DELETE
@app.route('/facilities/<int:id>', methods=['DELETE'])
def delete_facility(id):
    fac = Facility.query.get(id)
    db.session.delete(fac)
    db.session.commit()
    return jsonify({"message": "Facility deleted!"})

if __name__ == '__main__':
    app.run(debug=True)