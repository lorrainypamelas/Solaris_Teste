"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-green-600">SOLARIS Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">
            Sair
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Bem-vindo!</CardTitle>
              <CardDescription>Seu sistema de gestão de energia</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Login realizado com sucesso. Aqui você poderá gerenciar suas residências e aparelhos.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Residências</CardTitle>
              <CardDescription>Gerencie suas residências</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Em breve você poderá cadastrar e gerenciar suas residências.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Aparelhos</CardTitle>
              <CardDescription>Cadastre seus aparelhos</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Em breve você poderá cadastrar aparelhos e calcular o consumo.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
