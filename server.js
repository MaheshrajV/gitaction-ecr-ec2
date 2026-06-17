const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

app.get("/api/info", (req, res) => {

```
res.json({
    application: "DevOps Portfolio",
    environment: "Production",
    version: "1.0.0",
    status: "Healthy",
    timestamp: new Date()
});
```

});

app.listen(PORT, () => {

```
console.log(`Server running on port ${PORT}`);
```

});
