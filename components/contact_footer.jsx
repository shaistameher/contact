"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Card } from "./ui/card"
import { MapPin, Phone, Mail, Facebook, Instagram, MessageCircle } from "lucide-react"

export default function ContactFooter() {
  const [email, setEmail] = useState("")

  const handleSubscribe = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log("Subscribing email:", email)
    setEmail("")
  }

  return (
    <footer className="bg-gradient-to-br from-emerald-50 to-green-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Company Information Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              <h2 className="text-2xl font-sans font-bold text-primary">educaTree</h2>
            </div>

            <p className="text-muted-foreground font-serif leading-relaxed">
              Choose EducaTree Education Kolkata for expert guidance, personalized learning, proven results, and
              comprehensive support in JEE NEET, Kg to 12 all boards preparation.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p className="text-sm font-serif text-foreground">
                  43 B S S Road, West Tarapukur, Agarpara,
                  <br />
                  Kolkata 700109
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-sm font-serif text-foreground">tutor_provider@educatree.in</p>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-sm font-serif text-foreground">teachers_bureau@educatree.in</p>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-sm font-serif text-foreground">+91 7439625277</p>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button
                size="icon"
                variant="outline"
                className="rounded-full hover:bg-primary hover:text-white transition-colors bg-transparent"
              >
                <Facebook className="w-4 h-4" />
                <span className="sr-only">Facebook</span>
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="rounded-full hover:bg-primary hover:text-white transition-colors bg-transparent"
              >
                <Instagram className="w-4 h-4" />
                <span className="sr-only">Instagram</span>
              </Button>
              <Button size="icon" className="rounded-full bg-green-500 hover:bg-green-600">
                <MessageCircle className="w-4 h-4" />
                <span className="sr-only">WhatsApp</span>
              </Button>
            </div>
          </div>

          {/* Popular Services Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-sans font-semibold text-foreground">Popular Goals</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer group">
                <h4 className="font-sans font-medium text-foreground group-hover:text-primary transition-colors">
                  NEET UG
                </h4>
                <p className="text-sm text-muted-foreground font-serif mt-1">Medical entrance preparation</p>
              </Card>

              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer group">
                <h4 className="font-sans font-medium text-foreground group-hover:text-primary transition-colors">
                  JEE Advanced
                </h4>
                <p className="text-sm text-muted-foreground font-serif mt-1">Engineering entrance coaching</p>
              </Card>

              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer group">
                <h4 className="font-sans font-medium text-foreground group-hover:text-primary transition-colors">
                  Kg to 12
                </h4>
                <p className="text-sm text-muted-foreground font-serif mt-1">Complete school curriculum</p>
              </Card>

              <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer group">
                <h4 className="font-sans font-medium text-foreground group-hover:text-primary transition-colors">
                  Board Exams
                </h4>
                <p className="text-sm text-muted-foreground font-serif mt-1">All board preparations</p>
              </Card>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-sans font-semibold text-foreground">Newsletter</h3>
            <p className="text-muted-foreground font-serif">
              Stay updated with the latest educational resources, exam tips, and course announcements.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-4">
              <Input
                type="email"
                placeholder="sample@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="font-serif"
                required
              />
              <Button type="submit" className="w-full font-sans font-medium">
                Subscribe
              </Button>
            </form>

            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground font-serif text-center">
                By subscribing, you agree to receive educational updates and can unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground font-serif">
            © Copyright 2025 educatree All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
