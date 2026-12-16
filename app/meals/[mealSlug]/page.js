import Image from 'next/image'
import classes from './page.module.css'
import { getMeal } from '@/lib/meals'
// import { MealsNotFound } from 'next/navigation'

export default function MealsSlugPage({params}){
    const meal = getMeal(params.mealSlug)

    // if(!meal){
    //     MealsNotFound
    // }

    meal.instructions = meal.instructions.replace(/\n/g, '<br/>')
    return(
        <>
            <header className={classes.header}>
                <div className={classes.image}>
                   <Image src={meal.image} alt={meal.title} fill />
                </div>
                <div className={classes.headerText}>
                    <h1>{meal.title}</h1>
                    {/* <h1>TITLE</h1> */}
                    <p className = {classes.creator}>
                        {/* by <a href = {`mailto:${'EMAIL'}`}>NAME</a> */}
                         by <a href = {`mailto:${meal.creator_email}`}>{meal.creator}</a>
                    </p>
                    <p className = {classes.summary}>{meal.summary}</p>
                </div>
            </header>
            <main>
                <p className={classes.instructions} dangerouslySetInnerHTML={{
                    __html: meal.instructions
                }} />
            </main>
        </>
    )
}
