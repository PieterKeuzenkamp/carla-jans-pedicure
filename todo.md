# Todo - Website Carla Jans Pedicure

## Fase 1: Basis website (VOLTOOID)
- [x] Onderzoek carlajans.nl voor alle relevante informatie
- [x] Ontwerp keuze: "Aards Wellness" (terracotta, bosgroen, crème)
- [x] Homepage met alle secties (hero, over, behandelingen, prijzen, ProVoet/ProCert, verzekeringen, advies, reviews, cadeaubon, contact)
- [x] Echte foto's van Carla (nieuw uniform grijs/wit) integreren
- [x] ProVoet en ProCert sectie met accurate informatie
- [x] Verzekeringsinformatie met disclaimer
- [x] Cadeaubon pagina met afdrukbare bon
- [x] Alle Manus-vermeldingen verwijderd

## Fase 2: Full-stack upgrade (VOLTOOID)
- [x] Upgrade naar full-stack (web-db-user)
- [x] Database schema (users, services, appointments, settings)
- [x] Database migraties uitgevoerd
- [x] Initiële data (6 diensten, 3 instellingen) in database
- [x] Server-side tRPC routes (services, appointments, settings, contact, profile)
- [x] Admin-paneel voor Carla (diensten, afspraken, klanten, instellingen)
- [x] Klantenpaneel (inloggen, afspraken inzien, annuleren)
- [x] Cookie-banner component
- [x] NoNewClientsBanner component (dynamisch via database)
- [x] Navigatiebalk met auth-links (Beheer / Mijn Afspraken)
- [x] SEO meta-tags en Open Graph in index.html
- [x] SMTP-instellingen geconfigureerd (Hostinger)
- [x] E-mail herinneringen logica (sendReminders route)
- [x] Contactformulier (tRPC contact.send route)
- [x] Vitest tests (10 tests, alle geslaagd)

## Fase 3: Nog te doen
- [x] Rich snippets (Schema.org JSON-LD) in index.html
- [ ] Google Reviews placeholder/widget ruimte
- [ ] Carla instellen als admin in de database
- [ ] SMTP-wachtwoord van Hostinger invullen


## Fase 4: Supabase Migration (IN PROGRESS)
- [ ] Create Postgres schema in Supabase (users, services, appointments, settings tables)
- [ ] Set up Row Level Security (RLS) policies for data protection
- [ ] Migrate existing data from MySQL to Postgres (if any)
- [ ] Remove Manus OAuth SDK integration
- [ ] Implement Supabase Auth (email/password + social providers)
- [ ] Update OAuth callback handler to use Supabase session management
- [ ] Replace Drizzle ORM with Supabase client (supabase-js)
- [ ] Update server/db.ts to use Supabase PostgREST API
- [ ] Migrate all database queries to Supabase client
- [ ] Update environment variables to use Supabase credentials
- [ ] Install Supabase CLI and set up local development
- [ ] Configure remote production environment on Supabase
- [ ] Test all authentication and database operations
- [ ] Push changes to GitHub supabase-migration branch
- [ ] Create comprehensive migration documentation
