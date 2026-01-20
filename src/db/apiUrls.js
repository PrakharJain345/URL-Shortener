import { UAParser } from 'ua-parser-js';
import supabase from './supabase';
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
import Error from '../components/error';
export async function createUrl(data = {}, qrcode) {
  try {
      const { title, longUrl, customUrl, user_id } = data || {};    if (!title || !longUrl || !user_id) {
      throw new Error("Missing required fields");
    }

  const short_url = Math.random().toString(36).substring(2, 6);
    const fileName = `qr-${short_url}.png`;

    let qr = null;
    if (qrcode) {
      const { error: storageError } = await supabase.storage
        .from("qrs")
        .upload(fileName, qrcode, { upsert: false });
      if (storageError) throw new Error(storageError.message);

      qr = `${supabaseUrl}/storage/v1/object/public/qrs/${fileName}`;
    }

    const { data: insertData, error: insertError } = await supabase
      .from("urls")
      .insert([
        {
          title,
          original_url: longUrl,
          custom_url: customUrl || null,
          user_id,
          qr,
          short_url
        },
      ]).select();

    if (insertError) throw insertError;
    return insertData;
  } catch (err) {
    console.error("Error in createUrl:", err.message);
    throw err;
  }
}

export async function getUrls(userId) {
  if (!userId) throw new Error("Invalid user ID");
  const { data, error } = await supabase.from("urls").select("*").eq("user_id", userId);
  if (error) throw error;
  return data;
}

export async function deleteUrl(id) {
  const { data, error } = await supabase.from("urls").delete().eq("id", id);
  if (error) throw error;
  return data;
}

export async function getLongUrl(id) {
  const { data, error } = await supabase.from("urls").select("id,original_url").or(`short_url.eq.${id},custom_url.eq.${id}`).single();
  if (error) throw error;
  return data;
}

const parser = new UAParser();

export const storeClicks = async ({id , originalUrl})=>{
  try {
    const res = parser.getResult();
    const device = res.type || "desktop";

    const response = await fetch("https://ipapi.co/json/");
    const {city , country_name: country} = await response.json();

    await supabase.from("clicks").insert({
      url_id: id,
      city: city,
      country: country,
      device: device,

    })

    window.location.href = originalUrl;

  } catch (error) {
    console.error("Error recording clicks:", error);
  }
}


export async function getUrl({id,userId}) {
  if (!userId) throw new Error("Invalid user ID");
  const { data, error } = await supabase.from("urls").select("*").eq("id",id).eq("user_id", userId).single();
  if (error) throw error;
  return data;
}