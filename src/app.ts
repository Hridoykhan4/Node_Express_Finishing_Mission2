import express from "express";
import { pool } from "./config/db.js";
import logger from "./middleware/logger.js";
import userRoutes from "./modules/user/user.routes.js";
const app = express();

app.use(express.json());

// app.use(logger)

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use('/users', userRoutes)

// app.post("/users", async (req, res) => {
//   const { name, email, age, phone, address } = req.body;
//   const result = await pool.query(
//     `
//         INSERT INTO users (name, email, age, phone, address) VALUES ($1, $2, $3, $4, $5) RETURNING *
//         `,
//     [name, email, age, phone, address],
//   );
//   res.status(201).json({
//     success: true,
//     message: "Data Inserted Successfully",
//     data: result.rows[0],
//   });
// });

// app.get("/users", async (req, res) => {
//   const result = await pool.query(`
//             SELECT * from users 
//         `);
//   res.send(result.rows);
// });

// app.get("/users/:id", async (req, res) => {
//   const result = await pool.query(
//     `
//         SELECT * FROM users WHERE id = $1
//         `,
//     [req.params.id],
//   );
//   res.send(result.rows[0]);
// });

// app.put("/users/:id", async (req, res) => {
//   const { name, email, age, phone, address } = req.body;
//   const result = await pool.query(
//     `
//         UPDATE users SET name = $1, email = $2, age = $3, phone = $4, address = $5
//         WHERE id = $6 RETURNING *
//         `,
//     [name, email, age, phone, address, req.params.id],
//   );
//   res.send(result.rows[0]);
// });

// app.delete("/users/:id", async(req, res) => {
//     const result = await pool.query(`
//             DELETE FROM users where id = $1
//         `, [req.params.id])
//         res.send({
//             message: "Success",
//             result: result.rows
//         })
// })


/* TODO CRUD */
app.post('/todos', async(req, res) => {
    const { user_id, title, description, completed, due_date } = req.body;
    const result = await pool.query(
      `
           INSERT INTO todos(user_id, title, description, completed, due_date) VALUES ($1, $2, $3, $4, $5) RETURNING *
        `,
      [
        user_id,
        title,
        description || null,
        completed ?? false,
        due_date || null,
      ],
    );
    res.status(201).json({
      success: true,
      message: "Todo created",
      data: result.rows[0],
    });
})

app.get('/todos', async (req, res) => {
  const result = await pool.query(`
      SELECT title, description, completed, due_date FROM todos
      `);
    res.send(result.rows)
})

app.get('/todos/:id', async(req, res) => {
  const result = await pool.query(`
      SELECT * FROM todos WHERE id = $1
    `, [req.params.id])
    res.send(result.rows[0])
})

// app.put('/todos/:id', async (req, res) => {
//   const result = await pool.query(`
//       UPDATE users SET title(COL)
//     `)
// })

export default app;
