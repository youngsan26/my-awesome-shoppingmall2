"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-primary-foreground/70 uppercase mb-4">Contact</p>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-balance">문의하기</h2>
          <p className="mt-6 text-lg text-primary-foreground/70 max-w-2xl mx-auto leading-relaxed">
            MAISON과 함께할 준비가 되셨나요?
            <br />
            궁금한 점이 있으시면 언제든 연락해 주세요.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-primary-foreground/70 uppercase tracking-wide">성함</label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground"
                placeholder="홍길동"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-primary-foreground/70 uppercase tracking-wide">이메일</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground"
                placeholder="example@email.com"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-primary-foreground/70 uppercase tracking-wide">메시지</label>
            <Textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground min-h-[150px]"
              placeholder="문의 내용을 입력해 주세요"
            />
          </div>
          <Button type="submit" className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            보내기
          </Button>
        </form>
      </div>
    </section>
  )
}
