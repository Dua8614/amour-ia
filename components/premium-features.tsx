"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Crown, Zap, History, Users, MessageCircle, Star } from "lucide-react"

export function PremiumFeatures() {
  const premiumFeatures = [
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Conseils illimités",
      description: "Autant de conseils que vous voulez, 24h/24",
      free: "3 par jour",
      premium: "Illimité",
    },
    {
      icon: <Crown className="h-5 w-5" />,
      title: "IA Premium",
      description: "GPT-4 et Claude pour des conseils plus fins",
      free: "Groq (basique)",
      premium: "GPT-4 + Claude",
    },
    {
      icon: <History className="h-5 w-5" />,
      title: "Historique sauvegardé",
      description: "Retrouvez tous vos conseils précédents",
      free: "Aucun",
      premium: "Historique complet",
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: "Analyse de compatibilité",
      description: "Analysez votre compatibilité amoureuse",
      free: "Non disponible",
      premium: "Analyses détaillées",
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: "Chat en temps réel",
      description: "Conversation continue avec l'IA",
      free: "Questions isolées",
      premium: "Chat continu",
    },
    {
      icon: <Star className="h-5 w-5" />,
      title: "Conseils spécialisés",
      description: "Mariage, rupture, séduction, etc.",
      free: "Conseils généraux",
      premium: "12+ spécialisations",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header Premium */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Crown className="h-6 w-6 text-amber-600" />
            <CardTitle className="text-2xl text-amber-800">AmourIA Premium</CardTitle>
          </div>
          <p className="text-amber-700">Débloquez tout le potentiel de votre assistant amoureux IA</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-800">9,99€</div>
              <div className="text-sm text-amber-600">par mois</div>
            </div>
            <div className="text-center">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                7 jours gratuits
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Comparaison des fonctionnalités */}
      <div className="grid gap-4">
        {premiumFeatures.map((feature, index) => (
          <Card key={index} className="relative">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-rose-100 rounded-lg text-rose-600">{feature.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{feature.description}</p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium text-gray-500 mb-1">Version Gratuite</div>
                      <div className="text-gray-700">{feature.free}</div>
                    </div>
                    <div>
                      <div className="font-medium text-amber-600 mb-1 flex items-center gap-1">
                        <Crown className="h-3 w-3" />
                        Premium
                      </div>
                      <div className="text-amber-800 font-medium">{feature.premium}</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Premium */}
      <Card className="bg-gradient-to-r from-rose-500 to-purple-600 text-white">
        <CardContent className="p-6 text-center">
          <Crown className="h-12 w-12 mx-auto mb-4 text-amber-300" />
          <h3 className="text-xl font-bold mb-2">Prêt à débloquer votre potentiel amoureux ?</h3>
          <p className="mb-4 opacity-90">Rejoignez des milliers d'utilisateurs qui ont transformé leur vie amoureuse</p>
          <Button size="lg" className="bg-white text-rose-600 hover:bg-gray-100">
            <Crown className="mr-2 h-4 w-4" />
            Essayer Premium - 7 jours gratuits
          </Button>
          <p className="text-xs mt-2 opacity-75">Annulation possible à tout moment • Aucun engagement</p>
        </CardContent>
      </Card>
    </div>
  )
}
