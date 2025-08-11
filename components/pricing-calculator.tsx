"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calculator, TrendingUp, Users, Euro } from "lucide-react"

export function PricingCalculator() {
  const [users, setUsers] = useState(1000)
  const [conversionRate, setConversionRate] = useState(5)
  const [pricePerMonth, setPricePerMonth] = useState(9.99)

  const premiumUsers = Math.floor((users * conversionRate) / 100)
  const monthlyRevenue = premiumUsers * pricePerMonth
  const yearlyRevenue = monthlyRevenue * 12

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-blue-600" />
          Calculateur de Revenus AmourIA
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="users">Utilisateurs mensuels</Label>
            <Input
              id="users"
              type="number"
              value={users}
              onChange={(e) => setUsers(Number(e.target.value))}
              className="text-center"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="conversion">Taux conversion (%)</Label>
            <Input
              id="conversion"
              type="number"
              step="0.1"
              value={conversionRate}
              onChange={(e) => setConversionRate(Number(e.target.value))}
              className="text-center"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Prix Premium (€)</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={pricePerMonth}
              onChange={(e) => setPricePerMonth(Number(e.target.value))}
              className="text-center"
            />
          </div>
        </div>

        {/* Résultats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-800">{premiumUsers}</div>
              <div className="text-sm text-blue-600">Utilisateurs Premium</div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4 text-center">
              <Euro className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-800">{monthlyRevenue.toFixed(0)}€</div>
              <div className="text-sm text-green-600">Revenus mensuels</div>
            </CardContent>
          </Card>

          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-800">{yearlyRevenue.toFixed(0)}€</div>
              <div className="text-sm text-purple-600">Revenus annuels</div>
            </CardContent>
          </Card>
        </div>

        {/* Scénarios */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Scénarios de croissance :</h3>

          <div className="grid gap-2 text-sm">
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span>Débutant (500 users, 3% conv.)</span>
              <span className="font-semibold">{(500 * 0.03 * pricePerMonth).toFixed(0)}€/mois</span>
            </div>

            <div className="flex justify-between p-2 bg-blue-50 rounded">
              <span>Intermédiaire (2000 users, 5% conv.)</span>
              <span className="font-semibold text-blue-700">{(2000 * 0.05 * pricePerMonth).toFixed(0)}€/mois</span>
            </div>

            <div className="flex justify-between p-2 bg-green-50 rounded">
              <span>Avancé (10000 users, 8% conv.)</span>
              <span className="font-semibold text-green-700">{(10000 * 0.08 * pricePerMonth).toFixed(0)}€/mois</span>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h4 className="font-semibold text-amber-800 mb-2">💡 Conseils pour maximiser les revenus :</h4>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>• Commencez avec un prix bas (5-7€) puis augmentez</li>
            <li>• Offrez 7 jours gratuits pour réduire les frictions</li>
            <li>• Ajoutez des fonctionnalités premium régulièrement</li>
            <li>• Utilisez l'email marketing pour convertir</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
