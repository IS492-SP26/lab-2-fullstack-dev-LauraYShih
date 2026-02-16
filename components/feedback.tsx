"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Star, Send, MessageSquare, Clock } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface FeedbackEntry {
  id: string
  name: string
  message: string
  rating: number
  created_at: string
}

function StarRating({
  value,
  onChange,
  readonly = false,
}: {
  value: number
  onChange?: (val: number) => void
  readonly?: boolean
}) {
  const [hovered, setHovered] = useState(0)

  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          className={`transition-transform ${readonly ? "cursor-default" : "cursor-pointer hover:scale-110"}`}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          <Star
            className={`h-6 w-6 transition-colors ${
              star <= (hovered || value)
                ? "fill-amber-400 text-amber-400"
                : "fill-transparent text-border"
            }`}
          />
        </button>
      ))}
    </div>
  )
}

function FeedbackCard({ entry }: { entry: FeedbackEntry }) {
  const date = new Date(entry.created_at)
  const formatted = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <div className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
            {entry.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-card-foreground">
              {entry.name}
            </p>
            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>
                {formatted} at {time}
              </span>
            </div>
          </div>
        </div>
        <StarRating value={entry.rating} readonly />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {entry.message}
      </p>
    </div>
  )
}

export function Feedback() {
  const [feedbackList, setFeedbackList] = useState<FeedbackEntry[]>([])
  const [rating, setRating] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const supabase = createClient()

  // Fetch existing feedback on mount
  useEffect(() => {
    async function fetchFeedback() {
      const { data, error } = await supabase
        .from("feedback")
        .select("*")
        .order("created_at", { ascending: false })

      if (!error && data) {
        setFeedbackList(data as FeedbackEntry[])
      }
    }
    fetchFeedback()
  }, [supabase])

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel("feedback-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "feedback" },
        (payload) => {
          setFeedbackList((prev) => {
            const exists = prev.some((f) => f.id === payload.new.id)
            if (exists) return prev
            return [payload.new as FeedbackEntry, ...prev]
          })
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")

    if (rating === 0) {
      setError("Please select a rating before submitting.")
      return
    }

    setSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const message = formData.get("message") as string

    const { error: insertError } = await supabase.from("feedback").insert({
      name: name.trim(),
      message: message.trim(),
      rating,
    })

    setSubmitting(false)

    if (insertError) {
      setError("Something went wrong. Please try again.")
      return
    }

    setSubmitted(true)
    setRating(0)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <section id="feedback" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground text-center sm:text-4xl">
          Feedback
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-primary" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          {"I'd love to hear your thoughts! Leave a review or share your experience working with me."}
        </p>

        {/* Feedback form */}
        <div className="mx-auto mt-14 max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-sm">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Send className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-card-foreground">
                Thank You!
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Your feedback has been submitted successfully.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="feedback-name"
                  className="mb-1.5 block text-sm font-medium text-card-foreground"
                >
                  Name
                </label>
                <input
                  id="feedback-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label
                  htmlFor="feedback-message"
                  className="mb-1.5 block text-sm font-medium text-card-foreground"
                >
                  Feedback Message
                </label>
                <textarea
                  id="feedback-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share your thoughts..."
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-card-foreground">
                  Rating
                </label>
                <StarRating value={rating} onChange={setRating} />
              </div>

              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:shadow-lg hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Submitting..." : "Submit Feedback"}
              </button>
            </form>
          )}
        </div>

        {/* Feedback list */}
        <div className="mt-16">
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-8">
            <MessageSquare className="h-5 w-5" />
            <h3 className="font-heading text-lg font-semibold text-foreground">
              What People Say
            </h3>
            <span className="ml-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {feedbackList.length}
            </span>
          </div>

          {feedbackList.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              No feedback yet. Be the first to leave a review!
            </p>
          ) : (
            <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
              {feedbackList.map((entry) => (
                <FeedbackCard key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
