import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';

const db = sql('meals.db');

export async function getMeals(){
    await new Promise((resolve)=>setTimeout(resolve,5000));
      //throw new Error('Test error');
    return db.prepare('SELECT * from meals').all()
}

export function getMeal(slug){
    return db.prepare('SELECT * from meals where slug = ?').get(slug)
}

export async function saveMeal(meal){
    meal.slug = slugify(meal.title,{lower:true})
    meal.instructions = xss(meal.instructions)
    const extension = path.extname(meal.image.name).toLowerCase();
    const fileName = `${meal.slug}${extension}`;

    const bufferedImage = await meal.image.arrayBuffer();
    await mkdir('public/images', { recursive: true });
    await writeFile(`public/images/${fileName}`, Buffer.from(bufferedImage));
    meal.image = `/images/${fileName}`
   db.prepare(`
  INSERT INTO meals (title, summary, instructions, image, creator, creator_email, slug)
  VALUES (@title, @summary, @instructions, @image, @creator, @creator_email, @slug)
`).run(meal)
}