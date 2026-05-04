const db = require("../config/db");

exports.getProductos = (callback) => {
  db.query("SELECT * FROM productos", callback);
};

exports.createProducto = (data, callback) => {
  db.query("INSERT INTO productos SET ?", data, callback);
};

exports.updateStock = (id, stock, callback) => {
  db.query("UPDATE productos SET stock=? WHERE id=?", [stock, id], callback);
};