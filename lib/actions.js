   'use server'
   import { saveMeal } from "@/lib/meals";
   import { redirect } from "next/navigation";
   import { revalidatePath } from "next/cache";

   function IsValidText(text){
    return !text || text.trim() === ''
   }
   export async function shareMeal(prevState,formData){
        'use server'

        const meal = {
            title: formData.get('title'),
            summary: formData.get('summary'),
            instructions: formData.get('instructions'),
            image: formData.get('image'),
            creator: formData.get('name'),
            creator_email: formData.get('email')
        };

        if(IsValidText(meal.title) || 
        IsValidText(meal.summary) || 
        IsValidText(meal.instructions) || 
        IsValidText(meal.creator) || 
        IsValidText(meal.creator_email) ||
        !meal.creator_email.includes('@') ||
        !meal.image || meal.image.size === 0){
            //throw new Error('Invalid input - please check your data.')
            return{
                message: 'Invalid Input'
            }
        }
        //console.log(meal)
        await saveMeal(meal);
        //revalidatePath('/meals')
        redirect('/meals')
   }