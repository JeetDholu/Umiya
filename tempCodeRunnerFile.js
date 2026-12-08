

    }

});

app.post("/add-product", checkAuth, upload.single("image"), async (req, res) => {
    try {
        if (!req.file) return res.status(400).send("Error: Image file upload nahi hui hai.");
        const imageBase64 = req.file.buffer.toString("base64");
        const imageSrc = `data:${req.file.mimetype};base64,${imageBase64}`;
        const newProduct = new Product({
            name: req.body.name,
            image: imageSrc,
            company: req.body.company
        });
        await newProduct.save();
        res.redirect("/admin#product");
    } catch (error) {
        res.status(500).send("Error: " + error.message);
    }
});

app.get("/delete-product/:id", checkAuth, async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/admin#product");
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server started on port 3000");
});