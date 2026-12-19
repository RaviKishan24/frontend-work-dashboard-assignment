export const today = "2026-12-18";

export const clients = [
  { id: "c1", name: "Sunrise Foods", contact: "Anita Rao" },
  { id: "c2", name: "Kestrel Motors", contact: "Dev Malhotra" },
  { id: "c3", name: "Bloom Skincare", contact: "Tara Sen" },
];

// waitingOn: "client" or "us"
export const projects = [
  { id: "p1", clientId: "c1", title: "Chai launch film: final cut", status: "blocked", due: "2026-12-16", owner: "RM", waitingOn: "client", note: "Needs approval on the end card" },
  { id: "p2", clientId: "c1", title: "Oats reels: 6 captions", status: "in_progress", due: "2026-12-18", owner: "MK", waitingOn: "us", note: "Draft ready for review" },
  { id: "p3", clientId: "c2", title: "EV teaser colour grade", status: "in_progress", due: "2026-12-21", owner: "SD", waitingOn: "us", note: "" },
  { id: "p4", clientId: "c3", title: "Glow campaign thumbnails", status: "review", due: "2026-12-19", owner: "NV", waitingOn: "client", note: "Sent for review on Tuesday" },
];

export const invoices = [
  { id: "i1", clientId: "c1", title: "Invoice 2041: launch film", amount: 240000, status: "overdue", due: "2026-12-10", waitingOn: "client" },
  { id: "i2", clientId: "c2", title: "Invoice 2044: teaser phase 1", amount: 150000, status: "draft", due: "2026-12-20", waitingOn: "us" },
  { id: "i3", clientId: "c3", title: "Invoice 2039: thumbnails", amount: 60000, status: "paid", due: "2026-12-05", waitingOn: null },
];

// hiring can be linked to a client's work (clientId) or be general (null)
export const hiring = [
  { id: "h1", clientId: "c1", role: "Freelance editor for the Sunrise campaign", candidate: "Isha Verma", stage: "interview", due: "2026-12-18", owner: "AK", waitingOn: "us" },
  { id: "h2", clientId: null, role: "Motion designer", candidate: "Kabir Anand", stage: "offer", due: "2026-12-22", owner: "RM", waitingOn: "client" },
];

export const deals = [
  { id: "d1", clientId: "c2", title: "Kestrel EV: Q1 content retainer", stage: "proposal", value: 900000, nextStep: "Send revised quote", due: "2026-12-19", waitingOn: "us" },
  { id: "d2", clientId: "c3", title: "Bloom Men: launch shoot", stage: "negotiation", value: 450000, nextStep: "Wait for budget sign-off", due: "2026-12-24", waitingOn: "client" },
];

// the newest client message is the one shown at the top of the client page
export const messages = [
  { id: "m1", clientId: "c1", from: "us", author: "Riya", text: "Final cut is uploaded. Please check the end card.", sentAt: "2026-12-15T11:00:00" },
  { id: "m2", clientId: "c1", from: "client", author: "Anita Rao", text: "Can we try the end card with the new tagline before we approve? Also, when can we expect the invoice copy?", sentAt: "2026-12-17T16:40:00" },
  { id: "m3", clientId: "c2", from: "client", author: "Dev Malhotra", text: "Quote looks good, but we need the timeline split by month.", sentAt: "2026-12-17T10:15:00" },
  { id: "m4", clientId: "c3", from: "client", author: "Tara Sen", text: "Thumbnails look great. Waiting on our brand team for final sign-off.", sentAt: "2026-12-16T18:05:00" },
];