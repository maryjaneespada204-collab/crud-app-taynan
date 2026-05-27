require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase Connection
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// ✅ GET - Kunin lahat ng items
app.get('/api/items', async (req, res) => {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json(error);
  res.json(data);
});

// ✅ POST - Magdagdag ng bagong item
app.post('/api/items', async (req, res) => {
  const { name, description } = req.body;
  const { data, error } = await supabase
    .from('items')
    .insert([{ name, description }])
    .select();

  if (error) return res.status(500).json(error);
  res.status(201).json(data[0]);
});

// ✅ PUT - Mag-update ng item
app.put('/api/items/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  const { data, error } = await supabase
    .from('items')
    .update({ name, description })
    .eq('id', id)
    .select();

  if (error) return res.status(500).json(error);
  res.json(data[0]);
});

// ✅ DELETE - Burahin ang item
app.delete('/api/items/:id', async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase
    .from('items')
    .delete()
    .eq('id', id);

  if (error) return res.status(500).json(error);
  res.sendStatus(204);
});

// Patakbuhin ang server
app.listen(PORT, () => {
  console.log("Server running on http://localhost:${PORT}");
});