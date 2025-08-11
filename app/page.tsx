"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Sparkles, Copy, Edit3, Loader2, AlertCircle } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface RelationshipData {
  situation: string
  partnerName: string
  relationshipDuration: string
  problemType: string
  context: string
  tone: string
}

export default function HomePage() {
  const [formData, setFormData] = useState<RelationshipData>({
    situation: "",
    partnerName: "",
    relationshipDuration: "",
    problemType: "",
    context: "",
    tone: "chaleureux",
  })

  const [generatedMessage, setGeneratedMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editedMessage, setEditedMessage] = useState("")
  const [useGroq, setUseGroq] = useState(true) // Par défaut Groq (gratuit)

  const handleInputChange = (field: keyof RelationshipData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const generateMessage = async () => {
    if (!formData.situation || !formData.problemType) {
      toast({
        title: "Informations manquantes",
        description: "Veuillez remplir au moins la situation et le type de problème.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const endpoint = useGroq ? "/api/generate-advice-groq" : "/api/generate-advice-openai"
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Erreur lors de la génération du message")
      }

      const data = await response.json()
      setGeneratedMessage(data.message)
      setEditedMessage(data.message)
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de générer le message. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(isEditing ? editedMessage : generatedMessage)
      toast({
        title: "Copié !",
        description: "Le message a été copié dans votre presse-papiers.",
      })
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de copier le message.",
        variant: "destructive",
      })
    }
  }

  const saveEdit = () => {
    setGeneratedMessage(editedMessage)
    setIsEditing(false)
    toast({
      title: "Sauvegardé !",
      description: "Vos modifications ont été sauvegardées.",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-rose-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-rose-500" />
              <h1 className="text-2xl font-bold text-gray-900">AmourIA</h1>
              <span className="text-sm text-gray-600">• Votre assistant amoureux IA</span>
            </div>

            {/* Sélecteur de modèle IA */}
            <div className="flex items-center gap-2">
              <Label htmlFor="ai-model" className="text-sm font-medium">
                Modèle IA :
              </Label>
              <Select onValueChange={(value) => setUseGroq(value === "groq")} defaultValue="groq">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="groq">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Groq (Gratuit)
                    </div>
                  </SelectItem>
                  <SelectItem value="openai">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      OpenAI (Payant)
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            Conseils amoureux personnalisés par IA - 100% GRATUIT
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Des conseils d'amour
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600">
              sur mesure
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Partagez votre situation amoureuse et recevez des conseils personnalisés, chaleureux et bienveillants
            générés par notre IA spécialisée.
          </p>

          {/* Alerte gratuit */}
          <div className="mt-6 max-w-2xl mx-auto">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <h3 className="font-semibold text-green-800">Version 100% gratuite !</h3>
                <p className="text-sm text-green-700 mt-1">
                  Utilise Groq (Llama 3.1) - Aucun coût, aucune limite, conseils de qualité professionnelle. Vous pouvez
                  aussi utiliser OpenAI si vous avez une clé API.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Formulaire */}
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500" />
                Parlez-nous de votre situation
              </CardTitle>
              <CardDescription>Plus vous nous en direz, plus nos conseils seront personnalisés</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="situation">Quelle est votre situation actuelle ? *</Label>
                <Select onValueChange={(value) => handleInputChange("situation", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisissez votre situation..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="celibataire">Célibataire en recherche</SelectItem>
                    <SelectItem value="debut-relation">Début de relation</SelectItem>
                    <SelectItem value="couple-etabli">En couple depuis un moment</SelectItem>
                    <SelectItem value="relation-longue">Relation de longue durée</SelectItem>
                    <SelectItem value="complique">C'est compliqué</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="partnerName">Prénom de votre partenaire (optionnel)</Label>
                <Input
                  id="partnerName"
                  placeholder="ex: Marie, Thomas..."
                  value={formData.partnerName}
                  onChange={(e) => handleInputChange("partnerName", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Depuis combien de temps ?</Label>
                <Select onValueChange={(value) => handleInputChange("relationshipDuration", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Durée de la relation..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quelques-jours">Quelques jours</SelectItem>
                    <SelectItem value="quelques-semaines">Quelques semaines</SelectItem>
                    <SelectItem value="quelques-mois">Quelques mois</SelectItem>
                    <SelectItem value="moins-1-an">Moins d'un an</SelectItem>
                    <SelectItem value="1-3-ans">1 à 3 ans</SelectItem>
                    <SelectItem value="plus-3-ans">Plus de 3 ans</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="problemType">Quel type de conseil cherchez-vous ? *</Label>
                <Select onValueChange={(value) => handleInputChange("problemType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type de conseil..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="communication">Améliorer la communication</SelectItem>
                    <SelectItem value="conflit">Résoudre un conflit</SelectItem>
                    <SelectItem value="seduction">Conseils de séduction</SelectItem>
                    <SelectItem value="engagement">Questions d'engagement</SelectItem>
                    <SelectItem value="distance">Relation à distance</SelectItem>
                    <SelectItem value="jalousie">Gérer la jalousie</SelectItem>
                    <SelectItem value="rupture">Après une rupture</SelectItem>
                    <SelectItem value="autre">Autre situation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="context">Décrivez votre situation en détail</Label>
                <Textarea
                  id="context"
                  placeholder="Expliquez-nous ce qui vous préoccupe, ce que vous ressentez, les défis que vous rencontrez..."
                  value={formData.context}
                  onChange={(e) => handleInputChange("context", e.target.value)}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Quel ton préférez-vous ?</Label>
                <Select onValueChange={(value) => handleInputChange("tone", value)} defaultValue="chaleureux">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="chaleureux">Chaleureux et empathique</SelectItem>
                    <SelectItem value="humoristique">Avec une pointe d'humour</SelectItem>
                    <SelectItem value="direct">Direct et pragmatique</SelectItem>
                    <SelectItem value="romantique">Romantique et poétique</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={generateMessage}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Génération en cours...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Générer mes conseils GRATUITS
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Résultat */}
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-500" />
                Vos conseils personnalisés
              </CardTitle>
              <CardDescription>
                Conseils générés spécialement pour votre situation
                {useGroq && (
                  <span className="ml-2 inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Groq - Gratuit
                  </span>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {generatedMessage ? (
                <div className="space-y-4">
                  {isEditing ? (
                    <div className="space-y-3">
                      <Textarea
                        value={editedMessage}
                        onChange={(e) => setEditedMessage(e.target.value)}
                        rows={12}
                        className="resize-none"
                      />
                      <div className="flex gap-2">
                        <Button onClick={saveEdit} size="sm">
                          Sauvegarder
                        </Button>
                        <Button
                          onClick={() => {
                            setIsEditing(false)
                            setEditedMessage(generatedMessage)
                          }}
                          variant="outline"
                          size="sm"
                        >
                          Annuler
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="bg-gradient-to-r from-rose-50 to-purple-50 p-6 rounded-lg border border-rose-200">
                        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{generatedMessage}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={copyToClipboard} variant="outline" size="sm">
                          <Copy className="mr-2 h-4 w-4" />
                          Copier
                        </Button>
                        <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                          <Edit3 className="mr-2 h-4 w-4" />
                          Modifier
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>
                    Remplissez le formulaire et cliquez sur "Générer mes conseils" pour recevoir vos conseils
                    personnalisés gratuitement.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-gray-600">
          <p className="text-sm">
            AmourIA • Conseils amoureux générés par IA • 100% GRATUIT •
            <span className="text-rose-500"> Fait avec ❤️ pour l'amour</span>
          </p>
        </footer>
      </div>
    </div>
  )
}
