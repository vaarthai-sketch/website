"use client";

import React, { useState, useRef } from "react";
import { 
  Calendar, MapPin, Clock, Compass, Info, Check, CheckCircle2, ChevronDown, ChevronUp, Map, Accessibility, RefreshCw
} from "lucide-react";
import { churchConfig } from "@/data/config";
import { Button } from "@/components/Button";
import { Input, TextArea, Select } from "@/components/Input";
import { generateSubmissionId, trackPrimaryConversion } from "@/lib/analytics";

export default function EnglishPlanYourVisitPage() {
  // Visitor Form States
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    adultsCount: "1",
    kidsCount: "0",
    kidsAges: "",
    plannedDate: "",
    specialNeeds: ""
  });
  
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [canRetry, setCanRetry] = useState(false);
  const submissionIdRef = useRef<string | null>(null);
  const isSubmittingRef = useRef(false);

  // Accordion active FAQ state
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  const englishFaqs = [
    {
      id: "kids-ministry-process",
      question: "How does the children's check-in system work?",
      answer: "You can check in your children at the Vaarthai Kids desk 15 minutes before the Sunday service begins. Parents and children receive secure, matching identification tags. After the service, children are only released upon verification of the parent tag."
    },
    {
      id: "communion-practices",
      question: "When is Communion observed, and am I invited to participate?",
      answer: "We share Communion on the first and third Sunday of every month. All baptized believers who have accepted Jesus Christ as their personal Savior and are walking in fellowship with Him are invited to participate with us, regardless of denomination."
    },
    {
      id: "denomination-beliefs",
      question: "What denomination is Vaarthai Evangelical Church Inc?",
      answer: "We are an independent, Gospel-centered Evangelical and Pentecostal church community. We firmly believe in the Triune God, the absolute authority of Scripture, salvation by grace through faith alone, and the active ministry of the Holy Spirit."
    },
    {
      id: "parking-directions",
      question: "Where should I park when I arrive at the church?",
      answer: "There is ample dedicated parking right in front of our building. Our welcome and parking team will greet you upon arrival and help direct you to the main entrance."
    }
  ];

  const toggleFaq = (id: string) => {
    if (activeFaqId === id) {
      setActiveFaqId(null);
    } else {
      setActiveFaqId(id);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formStatus === "error") {
      setFormStatus("idle");
      setCanRetry(false);
    }
  };

  const submitVisitPlan = async () => {
    if (isSubmittingRef.current) return;

    // Field validations
    if (!formData.name.trim()) {
      setFormStatus("error");
      setCanRetry(false);
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      setFormStatus("error");
      setCanRetry(false);
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.phone.trim()) {
      setFormStatus("error");
      setCanRetry(false);
      setErrorMessage("Please enter your phone number.");
      return;
    }
    if (!formData.plannedDate) {
      setFormStatus("error");
      setCanRetry(false);
      setErrorMessage("Please select the Sunday date you plan to visit.");
      return;
    }

    isSubmittingRef.current = true;
    setFormStatus("loading");
    setErrorMessage("");
    setErrorCode(null);
    setCanRetry(false);

    if (!submissionIdRef.current) {
      submissionIdRef.current = generateSubmissionId("visit-en");
    }
    const submissionId = submissionIdRef.current;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("/api/plan-visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          ...formData,
          submissionId,
          language: "en",
        }),
      });

      let data: { success?: boolean; saved?: boolean; error?: string; errorCode?: string } | null = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data || data.success !== true || data.saved !== true) {
        setFormStatus("error");
        setCanRetry(true);
        setErrorCode(data?.errorCode || `HTTP_${response.status}`);
        setErrorMessage("We could not confirm your visit registration right now. Your details are still filled in below — please try again.");
        return;
      }

      setFormStatus("success");

      // Fire GA4 primary conversion ONLY after authoritative backend persistence succeeds
      trackPrimaryConversion(
        "plan_visit_success",
        {
          language: "en",
          adults_count: Math.max(1, parseInt(formData.adultsCount, 10) || 1),
          kids_count: Math.max(0, parseInt(formData.kidsCount, 10) || 0),
        },
        submissionId
      );
    } catch (err: unknown) {
      const isTimeout = err instanceof Error && err.name === "AbortError";
      setFormStatus("error");
      setCanRetry(true);
      setErrorCode(isTimeout ? "CLIENT_TIMEOUT" : "CLIENT_NETWORK_ERROR");
      setErrorMessage(
        isTimeout
          ? "The request took too long to respond. Your details are preserved — please tap Try Again."
          : "Network error while submitting your visit registration. Your details are preserved — please try again."
      );
    } finally {
      window.clearTimeout(timeoutId);
      isSubmittingRef.current = false;
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitVisitPlan();
  };

  const resetForm = () => {
    submissionIdRef.current = null;
    setFormData({
      name: "",
      email: "",
      phone: "",
      adultsCount: "1",
      kidsCount: "0",
      kidsAges: "",
      plannedDate: "",
      specialNeeds: ""
    });
    setFormStatus("idle");
    setCanRetry(false);
  };

  return (
    <div className="pb-20 space-y-16">
      
      {/* 1. Header Banner */}
      <section className="bg-primary text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
            You Are Welcome Here
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-black">Plan Your Visit</h1>
          <p className="text-stone-300 text-base md:text-lg max-w-xl mx-auto font-light leading-relaxed">
            We are eager to welcome you this Sunday! Here is what you can expect and how to prepare for your first visit with us.
          </p>
        </div>
      </section>

      {/* 2. Key Logistics grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Guide panels */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-serif text-2xl md:text-3xl font-black text-primary">
              Sunday Service Guide
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="border border-border p-5 rounded-lg bg-white space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Clock className="w-5 h-5 text-accent shrink-0" />
                  <h3>Service Duration</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Our Sunday worship service lasts approximately <strong>90 minutes</strong>. We recommend arriving 10-15 minutes early to park and grab a coffee.
                </p>
              </div>

              <div className="border border-border p-5 rounded-lg bg-white space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Accessibility className="w-5 h-5 text-accent shrink-0" />
                  <h3>Accessibility</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Our building features step-free ramp access, accessible restrooms, and designated parking spaces right by the main entrance.
                </p>
              </div>

              <div className="border border-border p-5 rounded-lg bg-white space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Check className="w-5 h-5 text-accent shrink-0" />
                  <h3>Communion Service</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  We partake of the Lord&apos;s Supper on the first and third Sunday of every month. All true believers in Christ are welcome to join us.
                </p>
              </div>

            </div>

            {/* Childcare & Check-in callout */}
            <div className="bg-neutral-light/50 border border-border p-6 rounded-lg space-y-3">
              <h3 className="font-serif font-bold text-primary text-lg">
                Children&apos;s Ministry (Vaarthai Kids)
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                We provide a safe, loving, and engaging environment for your children. Our check-in team will give you secure security tags and personally guide your children to their age-appropriate classrooms for Bible stories, songs, and crafts.
              </p>
              <div className="pt-2 text-xs text-stone-500 font-semibold flex items-center gap-1.5">
                <Info className="w-4 h-4 text-accent shrink-0" />
                <span>Classes are available for children ages 4 through Grade 6.</span>
              </div>
            </div>

            {/* Entrance Map details */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-primary text-lg flex items-center gap-2">
                <Map className="w-5 h-5 text-accent" />
                Sunday Worship Location
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                Join us every Sunday at <strong>10:00 AM</strong> for our weekly worship service.<br/><br/>We meet at the <strong>Westside Community Centre</strong>, located at <strong>{churchConfig.contact.address.street}, {churchConfig.contact.address.city}, {churchConfig.contact.address.state} {churchConfig.contact.address.zip}</strong>.
              </p>
              <div className="aspect-[21/9] w-full rounded-lg overflow-hidden border border-border bg-stone-100 shadow-inner relative flex items-center justify-center">
                <iframe
                  title="Vaarthai Evangelical Church Inc Location Map"
                  src={churchConfig.contact.address.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
            </div>

          </div>

          {/* 3. Let us know you are coming RSVP FORM */}
          <div className="lg:col-span-5 bg-white border border-border rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-black text-primary">
                Let Us Know You&apos;re Coming
              </h2>
              <p className="text-xs text-stone-600">
                Registering ahead helps our welcome team prepare your welcome gift and pre-register your kids for children&apos;s church!
              </p>
            </div>

            {formStatus === "success" ? (
              <div className="bg-emerald-50 border border-accent/20 rounded-lg p-6 text-center space-y-4 animate-fade-in-up">
                <CheckCircle2 className="w-12 h-12 text-accent mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-primary">Visit Registered!</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Dear <strong>{formData.name}</strong>, thank you for letting us know! We can&apos;t wait to meet you on <strong>{formData.plannedDate}</strong>. We have sent confirmation and arrival instructions to your email.
                  </p>
                </div>
                <button 
                  onClick={resetForm}
                  className="text-xs font-bold text-primary hover:text-accent underline"
                >
                  Edit Registration or Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <Input
                  label="Full Name"
                  name="name"
                  type="text"
                  placeholder="e.g., John Smith"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="e.g., john@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="e.g., 0412 345 678"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Select
                    label="Adults Attending"
                    name="adultsCount"
                    value={formData.adultsCount}
                    onChange={handleInputChange}
                    options={[
                      { value: "1", label: "1 Adult" },
                      { value: "2", label: "2 Adults" },
                      { value: "3", label: "3 Adults" },
                      { value: "4", label: "4+ Adults" }
                    ]}
                  />

                  <Select
                    label="Children Attending"
                    name="kidsCount"
                    value={formData.kidsCount}
                    onChange={handleInputChange}
                    options={[
                      { value: "0", label: "No Children" },
                      { value: "1", label: "1 Child" },
                      { value: "2", label: "2 Children" },
                      { value: "3", label: "3 Children" },
                      { value: "4", label: "4+ Children" }
                    ]}
                  />
                </div>

                {parseInt(formData.kidsCount) > 0 && (
                  <Input
                    label="Children's Ages"
                    name="kidsAges"
                    type="text"
                    placeholder="e.g., 4, 7"
                    value={formData.kidsAges}
                    onChange={handleInputChange}
                    helperText="Helps us assign your kids to the right class."
                  />
                )}

                <Input
                  label="Planned Sunday Visit Date"
                  name="plannedDate"
                  type="date"
                  value={formData.plannedDate}
                  onChange={handleInputChange}
                  required
                />

                <TextArea
                  label="Special Requirements or Accessibility Needs"
                  name="specialNeeds"
                  placeholder="Seating preferences, ramp assistance, etc..."
                  value={formData.specialNeeds}
                  onChange={handleInputChange}
                  rows={3}
                />

                {formStatus === "error" && (
                  <div
                    className="rounded-lg border border-red-200 bg-red-50/90 p-3.5 text-sm text-error space-y-2.5"
                    role="alert"
                  >
                    <p className="font-semibold leading-snug">{errorMessage}</p>
                    {errorCode && (
                      <p className="text-xs font-mono text-red-700/80" data-error-code={errorCode}>
                        Reference code: {errorCode}
                      </p>
                    )}
                    {canRetry && (
                      <button
                        type="button"
                        onClick={submitVisitPlan}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-white text-xs font-bold hover:bg-primary-light transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Try Again</span>
                      </button>
                    )}
                  </div>
                )}

                <Button 
                  type="submit" 
                  variant="primary" 
                  fullWidth 
                  className="font-bold py-3"
                  disabled={formStatus === "loading"}
                >
                  {formStatus === "loading" ? "Submitting Registration..." : "Register Your Visit"}
                </Button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* 4. FAQs Accordion Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-accent uppercase tracking-widest">Have Questions?</span>
          <h2 className="font-serif text-3xl font-black text-primary">Frequently Asked Questions</h2>
          <p className="text-sm text-stone-500">Answers to common questions visitors ask before attending for the first time.</p>
        </div>

        <div className="border border-border rounded-lg bg-white overflow-hidden divide-y divide-border">
          {englishFaqs.map((faq) => {
            const isExpanded = activeFaqId === faq.id;
            return (
              <div key={faq.id} className="transition-colors">
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-serif font-bold text-stone-900 hover:bg-neutral-light/30 focus:outline-none focus:bg-neutral-light/50"
                  aria-expanded={isExpanded}
                >
                  <span>{faq.question}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-accent shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-accent shrink-0 ml-4" />
                  )}
                </button>
                {isExpanded && (
                  <div className="px-5 pb-5 text-sm text-stone-600 leading-relaxed animate-fade-in-up">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
