const express = require("express");
const bodyParser = require("body-parser");
const db = require("./config/db"); // simple connection

const app = express();
app.use(express.json());
app.use(bodyParser.json());


// CREATE Service
app.post("/services", (req, res) => {
    const { ServiceCode, ServiceName, ServicePrice } = req.body;
    const sql = "INSERT INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)";
    db.query(sql, [ServiceCode, ServiceName, ServicePrice], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Service created");
    });
});

// READ Services
app.get("/services", (req, res) => {
    db.query("SELECT * FROM Services", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// UPDATE Service
app.put("/services/:id", (req, res) => {
    const { ServiceName, ServicePrice } = req.body;
    const sql = "UPDATE Services SET ServiceName=?, ServicePrice=? WHERE ServiceCode=?";
    db.query(sql, [ServiceName, ServicePrice, req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Service updated");
    });
});

// DELETE Service
app.delete("/services/:id", (req, res) => {
    const sql = "DELETE FROM Services WHERE ServiceCode=?";
    db.query(sql, [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Service deleted");
    });
});




// CREATE Car
app.post("/cars", (req, res) => {
    const { PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName } = req.body;
    const sql = "INSERT INTO Car (PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Car added");
    });
});

// READ Cars
app.get("/cars", (req, res) => {
    db.query("SELECT * FROM Car", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// UPDATE Car
app.put("/cars/:plate", (req, res) => {
    const { type, Model, ManufacturingYear, DriverPhone, MechanicName } = req.body;
    const sql = "UPDATE Car SET type=?, Model=?, ManufacturingYear=?, DriverPhone=?, MechanicName=? WHERE PlateNumber=?";
    db.query(sql, [type, Model, ManufacturingYear, DriverPhone, MechanicName, req.params.plate], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Car updated");
    });
});

// DELETE Car
app.delete("/cars/:plate", (req, res) => {
    const sql = "DELETE FROM Car WHERE PlateNumber=?";
    db.query(sql, [req.params.plate], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Car deleted");
    });
});




// CREATE ServiceRecord
app.post("/records", (req, res) => {
    const { RecordNumber, ServiceDate, PlateNumber, ServiceCode } = req.body;
    const sql = "INSERT INTO ServiceRecord (RecordNumber, ServiceDate, PlateNumber, ServiceCode) VALUES (?, ?, ?, ?)";
    db.query(sql, [RecordNumber, ServiceDate, PlateNumber, ServiceCode], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Service record created");
    });
});

// READ ServiceRecords
app.get("/records", (req, res) => {
    db.query("SELECT * FROM ServiceRecord", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// UPDATE ServiceRecord
app.put("/records/:id", (req, res) => {
    const { ServiceDate, PlateNumber, ServiceCode } = req.body;
    const sql = "UPDATE ServiceRecord SET ServiceDate=?, PlateNumber=?, ServiceCode=? WHERE RecordNumber=?";
    db.query(sql, [ServiceDate, PlateNumber, ServiceCode, req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Service record updated");
    });
});

// DELETE ServiceRecord
app.delete("/records/:id", (req, res) => {
    const sql = "DELETE FROM ServiceRecord WHERE RecordNumber=?";
    db.query(sql, [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Service record deleted");
    });
});




// CREATE Payment
app.post("/payments", (req, res) => {
    const { PaymentNumber, AmountPaid, PaymentDate, RecordNumber } = req.body;
    const sql = "INSERT INTO Payment (PaymentNumber, AmountPaid, PaymentDate, RecordNumber) VALUES (?, ?, ?, ?)";
    db.query(sql, [PaymentNumber, AmountPaid, PaymentDate, RecordNumber], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Payment added");
    });
});

// READ Payments
app.get("/payments", (req, res) => {
    db.query("SELECT * FROM Payment", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// UPDATE Payment
app.put("/payments/:id", (req, res) => {
    const { AmountPaid, PaymentDate, RecordNumber } = req.body;
    const sql = "UPDATE Payment SET AmountPaid=?, PaymentDate=?, RecordNumber=? WHERE PaymentNumber=?";
    db.query(sql, [AmountPaid, PaymentDate, RecordNumber, req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Payment updated");
    });
});

// DELETE Payment
app.delete("/payments/:id", (req, res) => {
    const sql = "DELETE FROM Payment WHERE PaymentNumber=?";
    db.query(sql, [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.send("Payment deleted");
    });
});



app.listen(3000, () => {
    console.log("Server running on http://localhost:${PORT}");
});