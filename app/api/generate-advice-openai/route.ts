import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"
import { type NextRequest, NextResponse } from "next/server"

interface RelationshipData {
  situation: string
  partnerName: string
  relationshipDuration: string
  problemType: string
  context: string
  tone: string
}

export async function POST(req: NextRequest) {
  try {
    const data: RelationshipData = await req.json()

    // Vérifier si la clé OpenAI est configurée
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "Clé API OpenAI non configurée. Utilisez Groq (gratuit) à la place." },
        { status: 400 },
      )
    }

    // Construction du prompt personnalisé
    const prompt = buildPrompt(data)

    const { text } = await generateText({
      model: openai("gpt-4o-mini"), // Version moins chère
      prompt,
      maxTokens: 800,
      temperature: 0.7,
    })

    return NextResponse.json({ message: text })
  } catch (error) {
    console.error("Erreur lors de la génération:", error)
    return NextResponse.json({ error: "Erreur lors de la génération du conseil" }, { status: 500 })
  }
}

function buildPrompt(data: RelationshipData): string {
  const { situation, partnerName, relationshipDuration, problemType, context, tone } = data

  let toneInstruction = ""
  switch (tone) {
    case "chaleureux":
      toneInstruction = "avec un ton chaleureux, empathique et bienveillant"
      break
    case "humoristique":
      toneInstruction = "avec une pointe d'humour léger et bienveillant"
      break
    case "direct":
      toneInstruction = "de manière directe et pragmatique, mais toujours bienveillante"
      break
    case "romantique":
      toneInstruction = "avec un ton romantique et poétique"
      break
    default:
      toneInstruction = "avec un ton chaleureux et empathique"
  }

  const partnerNameText = partnerName ? ` (${partnerName})` : ""
  const durationText = relationshipDuration ? ` depuis ${relationshipDuration}` : ""

  return `Tu es un conseiller en relations amoureuses expert, spécialisé dans les conseils personnalisés en français. 

Situation de la personne :
- Situation actuelle : ${situation}${durationText}
- Partenaire${partnerNameText}
- Type de conseil recherché : ${problemType}
- Contexte détaillé : ${context || "Non spécifié"}

Consignes :
1. Réponds ${toneInstruction}
2. Donne des conseils concrets et actionnables
3. Sois empathique et compréhensif
4. Utilise un français naturel et accessible
5. Structure ta réponse avec des paragraphes clairs
6. Évite les conseils trop génériques
7. Adapte tes conseils à la situation spécifique décrite
8. Termine par une note d'encouragement

Longueur : Entre 200 et 400 mots maximum.

Génère maintenant un conseil personnalisé pour cette situation :`
}
