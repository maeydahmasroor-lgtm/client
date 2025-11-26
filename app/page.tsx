/*"use client"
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
}*/
/*"use client";

import { useState, FormEvent } from "react";
import { supabase } from "@/utils/supabase/client";

interface Post {
  id?: number;
  name: string[];
  image_txt?: string;
}

export default function AddPostForm() {
  const [name, setName] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [result, setResult] = useState<Post[] | string>("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!image) {
      setResult("Please select an image.");
      return;
    }

    // Upload image to Supabase Storage
    const fileName = `${Date.now()}-${image.name}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("iamges") // bucket name
      .upload(fileName, image);

    if (uploadError) {
      setResult(`Upload Error: ${uploadError.message}`);
      return;
    }

    // Public URL of uploaded image
    const imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images/${uploadData.path}`;

    // Prepare Post row
    const newPost: Post = {
      name: name.split(",").map((s) => s.trim()),
      image_txt: imageUrl,
    };

    // Insert into table
    const { data, error } = await supabase.from("post").insert([newPost]).select();

    if (error) {
      setResult(`Insert Error: ${error.message}`);
      return;
    }

    setResult(data || []);
    setName("");
    setImage(null);
  }

  return (
    <div>
      <h2>Add Post (Text + Image)</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        
        <label>Text Array (comma separated): </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="one, two, three"
          required
          style={{ width: "100%", marginBottom: "1rem" }}
        />

        <label>Upload Image: </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] ?? null)}
          required
          style={{ marginBottom: "1rem" }}
        />

        <button type="submit">Add Post</button>
      </form>

      <pre>
        {typeof result === "string"
          ? result
          : JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
}
*/
"use client";

import { useState, FormEvent } from "react";
import { supabase } from "@/utils/supabase/client";

interface Post {
  id?: number;
  name: string[];
  image_txt?: string; // file path in bucket
}

export default function AddPostForm() {
  const [name, setName] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [result, setResult] = useState<Post[] | string>("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!image) {
      setResult("Please select an image.");
      return;
    }

    try {
      // Upload image to Supabase Storage
      const fileName = `${Date.now()}-${image.name}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("iamges") // ✅ bucket name
        .upload(fileName, image);

      if (uploadError) throw uploadError;

      // Store only the **path** in database
      const newPost: Post = {
        name: name.split(",").map((s) => s.trim()),
        image_txt: uploadData.path,
      };

      // Insert into table
      const { data, error } = await supabase.from("post").insert([newPost]).select();
      if (error) throw error;

      setResult(data || []);
      setName("");
      setImage(null);
    } catch (err: any) {
      setResult(`Error: ${err.message}`);
    }
  }

  return (
    <div>
      <h2>Add Post (Text + Image)</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <label>Text Array (comma separated): </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="one, two, three"
          required
          style={{ width: "100%", marginBottom: "1rem" }}
        />

        <label>Upload Image: </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] ?? null)}
          required
          style={{ marginBottom: "1rem" }}
        />

        <button type="submit">Add Post</button>
      </form>

      <pre>
        {typeof result === "string"
          ? result
          : JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
}
