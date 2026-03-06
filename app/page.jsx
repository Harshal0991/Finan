import React from "react";
import HeroSection from "@/components/hero";
import {
  featuresData,
  howItWorksData,
  statsData,
  testimonialsData,
} from "@/data/landing";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";



export default function Home() {
  return (
    <div className="mt-32 md:mt-36">
      <HeroSection />

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            {statsData.map((item, index) => (
              <Card
                key={index}
                className="glass-card border-none bg-gradient-to-br from-blue-50/80 to-indigo-50/80 p-4 text-center dark:from-slate-900/60 dark:to-slate-900/20"
              >
                <CardContent className="space-y-1 p-0">
                  <div className="text-2xl font-semibold text-blue-700 md:text-3xl">
                    {item.value}
                  </div>
                  <div className="text-xs font-medium text-muted-foreground md:text-sm">
                    {item.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            Everything you need to manage your finances
          </h2>
          <p className="mt-3 text-center text-sm text-muted-foreground md:text-base">
            Powerful tools to track spending, plan budgets, and uncover insights.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuresData.map((feature, index) => (
              <Card
                key={index}
                className="h-full border-border/70 bg-background/60 transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <CardContent className="space-y-4 pt-6">
                  <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-50 py-16 dark:bg-slate-900/40">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            How it works
          </h2>
          <p className="mt-3 text-center text-sm text-muted-foreground md:text-base">
            Get up and running in minutes with a simple, guided flow.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {howItWorksData.map((step, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-500/10">
                  {step.icon}
                </div>
                <h3 className="mb-3 text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

                      {/* <section className="py-20">
                        <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-16">
                        What our users say                 </h2>
                <div className="grid grid-cols-1 md: grid-cols-3 gap-8">
                  {testimonialsData.map((testimonial,index)=>(
                    <Card key={index} className="p-6">
                  <CardContent className="pt-4">
                    <div className="flex items-center mb-4">
                      <Image 
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                      />
                      <div className="ml-4">
                        <div className = "font-semibold">{testimonial.name}</div>
                        <div className = "test-sm text-gray-600">{testimonial.role}</div>
                      </div>
                    </div>
                    <p className = "text-gray-600">{testimonial.quote}</p>

                  </CardContent>
                </Card>
                  ))}
                </div>
              </div>
                      </section> */}

      <section className="bg-blue-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Ready to take control of your finances?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-sm text-blue-100 md:text-base">
            Join thousands of users who are already managing their money
            smarter with FinanSmartz.
          </p>
          <Link href="/dashboard">
            <Button
              size="lg"
              className="animate-bounce rounded-full bg-white px-10 text-blue-600 shadow-lg hover:bg-blue-50"
            >
              Let&apos;s start
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}