"use client"
import { useState, FormEvent } from 'react';
import { supabase } from "@/utils/supabase/client"; // <-- client-side only

interface Post {
  id?: number;
  name: string[];
}

export default function AddPostForm() {
  const [name, setTextarray] = useState<string>('');
  const [result, setResult] = useState<Post[] | string>('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const newPost: Post = { name: name.split(",").map(s => s.trim()) };
    const { data, error } = await supabase
      .from("post")
      .insert([newPost])
      .select()
    
    if (error) {
      setResult(`Error: ${error.message}`);
    } else {
      setResult(data || []);
      setTextarray('');
    }
  }

  return (
    <div>
      <h2>Add Post</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>Text Array (comma separated): </label>
          <input
            value={name}
            onChange={e => setTextarray(e.target.value)}
            placeholder="one, two, three"
            required
            style={{ width: '100%' }}
          />
        </div>
        <button type="submit">Add Post</button>
      </form>
      <pre>{typeof result === 'string' ? result : JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}