import Image from "next/image";
import { Handshake, Landmark, Users } from "lucide-react";

import { CTASection } from "@/components/site/CTASection";
import { IconCard, NumberedRow } from "@/components/site/Cards";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { SectionIntro } from "@/components/site/SectionIntro";
import { TeamBiographyDialog } from "@/components/site/TeamBiographyDialog";
import type { ContentResolver } from "@/lib/site/types";

const seniorResearchers = [
  {
    name: "Abdi Shukri",
    image: "abdi-shukri.jpg",
    bio: "Abdi is a senior researcher at Hiraad Institute. He holds a PhD in Regional and Environmental Economics and has received the Stipendium Hungaricum, Erasmus+, IHEA, and Nuffic Orange Knowledge Programme scholarships. He has published more than 10 articles in international journals, including Land, Agriculture, Tourism and Hospitality, Heritage, and Environment and Ecology Research. His research focuses on regional, environmental, and natural resource economics. He is also an Assistant Professor at the University of Kebridahar and the Founding Editor-in-Chief of the University of Kebridahar Journal of Agro-Pastoral and Environmental Research. Through teaching, research, and community service, Abdi aims to contribute to sustainable development in the Somali Region and beyond.",
  },
  {
    name: "Abdilahi Elmi",
    image: "abdilahi-elmi.jpg",
    bio: "Abdilahi is a senior researcher at Hiraad Institute and Deputy Executive Director for Research and Development, leading the Institute’s research activities. He is also an Associate Editor of the Hiraad Research Journal, a PhD Fellow in Mental Health at Addis Ababa University, and an Affiliate Researcher at King’s College London. He holds bachelor’s degrees in Psychology and Management and master’s degrees in Psychology of Peace and Conflict Studies and Social Work. He previously directed the East African Child Development Research Institute at Jigjiga University. His research interests include mental health systems strengthening, cultural psychiatry, lived experiences, and locally grounded evidence for lasting impact.",
  },
  {
    name: "Mohamed Abdi Sigale",
    image: "mohamed-abdi-sigale.jpg",
    bio: "Mohamed is a multidisciplinary senior researcher at Hiraad Institute with a BA in Psychology and master’s degrees in Early Childhood Care and Education, Psychology of Peace and Conflict Studies, and Natural Resources and Environmental Economics. He is awaiting his PhD defence in Early Childhood Development at the University of South Africa. He has more than 10 years of experience in academia, humanitarian work, and program leadership.",
  },
  {
    name: "Maslah Mohamed Dualed",
    image: "maslah-mohamed-dualed.jpg",
    bio: "Maslah is a senior researcher at Hiraad Institute. He holds a BSc in Rural Development and Agricultural Extension and an MSc in Rural Development and Agricultural Innovation Communication. His research interests include rural development, agricultural extension, digital agriculture, technology adoption, pastoral development, and livelihood diversification. He is pursuing a PhD at the Hungarian University of Agriculture and Life Sciences (MATE) and is passionate about advancing education, research, and sustainable development through innovation and knowledge sharing.",
  },
  {
    name: "Muna Ahmed Hassan",
    image: "muna-ahmed-hassen.jpg",
    bio: "Muna is a senior researcher at Hiraad Institute. She holds a master’s degree in Rural Development and Agricultural Communication and has conducted research across several related disciplines. Her research interests include pastoral development, conflict resolution, peacebuilding, and community mobilization.",
  },
  {
    name: "Mahamed Abdi Wali",
    image: "mahamed-abdiwali.jpg",
    bio: "Mahamed is a senior researcher at Hiraad Institute and a doctoral researcher in the Department of Health Services Research at Maastricht University’s Care and Public Health Research Institute. He is also an Assistant Professor of Health Sciences at Kabridahar University, where he directs Research, Publication, and Ethics Dissemination. His research connects health economics, infectious diseases, mental health, and public health, examining how health systems and social and environmental factors shape population health. His work has appeared in international journals including BMJ and BJPsych Open, as well as journals published by Elsevier and Taylor & Francis. He aims to produce evidence for effective, equitable, and context-sensitive health policies and interventions.",
  },
  {
    name: "Mubarek Jemal Ismail",
    image: "mubarek-jamal-ismail.jpg",
    bio: "Mubarek is a senior researcher at Hiraad Institute, an academic leader, and a Lecturer in Political Science and International Relations with more than a decade of research experience in the Somali Region. He previously held leadership roles at Jigjiga University, including Vice College Dean and Department Head. He holds an MA in Development Studies from Addis Ababa University and a BA in Political Science and International Relations from Jigjiga University. His expertise includes conflict dynamics, peacebuilding, livelihoods, governance, and qualitative and mixed-methods research. He has conducted research for the Rift Valley Institute, House of Federation, Mercy Corps, IRI, and Policy Studies Institute, and has extensive experience in field supervision, baseline assessments, data collection, and translating research instruments in Somali, Amharic, and English.",
  },
  {
    name: "Abdikadir Mohamed",
    image: "abdikadir-mohamed.jpg",
    bio: "Abdikadir is a senior researcher at Hiraad Institute. His professional interests span entrepreneurship, communications, training, and development, especially entrepreneurship, education and skills development, youth employability, digital transformation, strategic communications, and public policy. He holds an MBA and a bachelor’s degree in Journalism and Communications with a minor in Law. His academic and applied research includes entrepreneurship education and students’ entrepreneurial intentions, as well as a GIZ-supported study of TVET digital and entrepreneurship readiness. His research interests also include TVET and skills development, innovation ecosystems, financial inclusion, gender-responsive development, and inclusive economic opportunities. He is an ILO-certified Start and Improve Your Business (SIYB) Trainer.",
  },
  {
    name: "Abdirahman A. Muhumad",
    image: "abdirahman-a-muhumed.jpg",
    bio: "Abdirahman is a PhD student and research fellow at Ruhr University Bochum, and a faculty member in the Department of Sociology at Jigjiga University. His research areas include forced migration and displacement, migrant transnationalism, informal social protection, and durable solutions for displacement-affected communities. His work has appeared in peer-reviewed migration and refugee studies journals, including the Journal of Refugee Studies, Comparative Migration Studies, and the Journal of Ethnic and Migration Studies.",
  },
];

const programTeam = [
  { name: "Hassen Mahamed Jerar (Ass Prof)", image: "hassen-mahamed-jerar.jpg", position: "Executive Director" },
  { name: "Abdilahi Elmi Mumin (PhD Fellow)", image: "abdilahi-elmi-mumin.jpg", position: "Deputy Executive Director for Research and Development" },
  { name: "Usame Mohamed", image: "usame-mohamed.jpg", position: "Deputy Executive Director for Program and Partnership" },
  { name: "Ibrahim Mohamed", image: "ibrahim-mohamed.jpg", position: "Auditor General" },
  { name: "Mustafe Abdirahman Abdi (PhD Candidate)", image: "mustafe-abdirahman-abdi.jpg", position: "Research and Development Director" },
  { name: "Mohamud Abdirashid", image: "mohamud-abdirashid.jpg", position: "Communications and Outreach Director" },
  { name: "Ahmed Taman Hassan", image: "ahmed-taman-hassen.jpg", position: "Program and Partnership Lead" },
];

const interns = [
  { name: "Neima Ahmed Mohumed", image: "neima-ahmed-muhumed.jpg", study: "Public health; master’s degree in nutrition" },
  { name: "Abdi Nasir Nadir Hussein", image: "abdinasir-nadir-hussein.jpg", study: "Bachelor’s degree in Social Work" },
  { name: "Sakariye Ahmed Mohamed", image: "sakariye-ahmed-mohamed.jpg", study: "Social Work" },
  { name: "Abdikaid Ahmed Yusuf", image: "abdikaid-ahmed-yusuf.jpg", study: "Public Health (MPH); expertise in WASH, nutrition, disaster risk management, and financial inclusion" },
  { name: "Suhur Abdukadir Mohamed", image: "suhur-abdukadir-mohamed.jpg", study: "Software Engineering" },
  { name: "Kadra Hamud Husein", image: "kadra-hamud-hussein.jpg", study: "Sociology" },
  { name: "Abukar Abdulahi Hassen", image: "abukar-abdulahi-hassen.jpg", study: "BA in Petroleum Engineering, Public Administration, and Development Management; master’s in Project Planning and Management" },
  { name: "Abdifatah Abdinoor Salad", image: "abdifatah-abdinoor-salad.jpg", study: "MA in Psychology of Peace and Conflict Studies" },
  { name: "Ridwan Omer Abdi", image: "ridwan-omer-abdi.jpg", study: "Medicine (MD)" },
  { name: "Kaltun Abdilahi Duale", image: "kaltun-abdilahi-duale.jpg", study: "Law (LL.B); fourth-year law student" },
  { name: "Mohamed Omar Dayah", image: "mohamed-omar-dayah.jpg", study: "Civil Engineering" },
  { name: "Said Ahmed Muse", image: "said-ahmed-muse.jpg", study: "Computer Science" },
  { name: "Habi Abdi Siyad", image: "habi-abdi-siyad.jpg", study: "Software Engineering student" },
  { name: "Badri Hassen Bade", image: "badri-hassen-bade.jpg", study: "Public Administration" },
  { name: "Kadar Shafi Ismial", image: "kader-shafi-ismail.jpg", study: "Software Engineering" },
  { name: "Ahmed Sheekh Mahamuud", image: "ahmed-sheikh-mohaned.jpg", study: "Medical Laboratory" },
  { name: "Ladan Ahmed Haybe", image: "ladan-ahmed-haybe.jpg", study: "Undergraduate; seventh-year medical intern" },
  { name: "Nasra Mahamed Hassan", image: "nasra-mahamed-hassen.jpg", study: "Human Nutrition" },
  { name: "Abdirahman Taman Abdi", image: "abdirahman-taman-abdi.jpg", study: "Chemistry" },
  { name: "Bashir Isman Tukale", image: "bashir-isman-tukale.jpg", study: "Social Work" },
];

function TeamPortrait({
  name,
  image,
  folder,
  category,
  detail,
  bio,
  position,
  study,
}: {
  name: string;
  image: string;
  folder: string;
  category: string;
  detail?: "bio" | "intern";
  bio?: string;
  position?: string;
  study?: string;
}) {
  return (
    <article className="team-person">
      <div className="team-person-image">
        <Image
          src={`/images/team/${folder}/${image}`}
          alt={name}
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="team-person-copy">
        <p className="team-person-category">{category}</p>
        <h3>{name}</h3>
        {position ? <p className="team-person-role">{position}</p> : null}
        {detail === "bio" ? (
          <TeamBiographyDialog
            name={name}
            image={`/images/team/${folder}/${image}`}
            bio={bio || "Biography coming soon."}
          />
        ) : null}
        {detail === "intern" ? (
          <dl className="team-person-facts">
            <div>
              <dt>Field of study</dt>
              <dd>{study || "Details coming soon"}</dd>
            </div>
          </dl>
        ) : null}
      </div>
    </article>
  );
}

interface AboutPageContentProps {
  c: ContentResolver;
}

export function AboutPageContent({ c }: AboutPageContentProps) {
  const storyImage1 = c.i(
    "about.story.image1",
    "/images/about/story-workshop-discussion.jpg"
  );
  const storyImage2 = c.i(
    "about.story.image2",
    "/images/about/story-research-training.jpg"
  );

  return (
    <PageShell t={c.t}>
      <PageHero
        eyebrow={c.t("about.hero.eyebrow", "ABOUT HIRAAD")}
        title={c.t("about.hero.title", "Shaping policy through\nlocally grounded research")}
        description={c.t(
          "about.hero.description",
          "Hiraad Institute, a non-partisan, non-profit think tank established in the Somali Region of Ethiopia, fosters dialogue and contributes to evidence-based policy making. The Institute serves as a hub for policy-oriented research, analysis, and knowledge production."
        )}
        secondaryDescription={c.t(
          "about.hero.secondaryDescription",
          "The Institute is based in Jigjiga, Somali Region, Ethiopia."
        )}
      />

      <section className="section section--surface about-story">
        <div className="container split-grid">
          <div className="stack">
            <SectionIntro
              eyebrow={c.t("about.story.eyebrow", "OUR STORY")}
              title={c.t("about.story.title", "Why Hiraad exists")}
              size="lg"
            />
            <p className="body-copy">
              {c.t(
                "about.story.p1",
                "For decades, policy decisions affecting the Somali Region have been shaped without sufficient input from the communities they impact most. Hiraad Institute was founded to change that."
              )}
            </p>
            <p className="body-copy">
              {c.t(
                "about.story.p2",
                'The word "Hiraad" means "vision" in Somali — a fitting name for an institute committed to seeing clearly, thinking independently, and working toward a future where policy is informed by evidence and grounded in local realities.'
              )}
            </p>
            <p className="body-copy">
              {c.t(
                "about.story.p3",
                "We believe that sustainable development and lasting peace in the Horn of Africa require research institutions that understand the region from the inside — its languages, cultures, histories, and aspirations."
              )}
            </p>
          </div>

          <div className="stack">
            <div className="image-block image-block--large">
              <Image src={storyImage1} alt="Participants at Hiraad's pre-launch workshop" fill className="cover-image" sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>
            <div className="image-block image-block--small">
              <Image src={storyImage2} alt="Participant at a Hiraad education research consultation" fill className="cover-image" sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark about-mission-vision">
        <div className="container split-grid">
          <article className="dark-panel">
            <p className="eyebrow eyebrow--accent">{c.t("about.mission.eyebrow", "OUR MISSION")}</p>
            <p>{c.t("about.mission.text", "To cultivate a culture of inquiry and evidence-based public policy-making in the Somali Region.")}</p>
          </article>

          <article className="dark-panel">
            <p className="eyebrow eyebrow--accent">{c.t("about.vision.eyebrow", "OUR VISION")}</p>
            <p>{c.t("about.vision.text", "An empowered Somali Region where evidence-based public policy-making guides policies, strategies, and interventions.")}</p>
          </article>
        </div>
      </section>

      <section className="section section--surface about-values">
        <div className="container">
          <SectionIntro
            eyebrow={c.t("about.values.eyebrow", "CORE VALUES")}
            title={c.t("about.values.title", "The principles that guide our work")}
            size="lg"
          />

          <div className="stack stack--tight">
            <NumberedRow
              index="01"
              title={c.t("about.values.1.title", "Intellectual Independence")}
              description={c.t(
                "about.values.1.description",
                "Hiraad maintains strict non-partisanship and analytical independence. Research outputs are insulated from political pressure, donor influence, and advocacy-driven distortion."
              )}
            />
            <NumberedRow
              index="02"
              title={c.t("about.values.2.title", "Contextual Integrity")}
              description={c.t(
                "about.values.2.description",
                "All research and policy analysis is grounded in the social, cultural, historical, and economic realities of the Somali Region and the wider Somali context."
              )}
            />
            <NumberedRow
              index="03"
              title={c.t("about.values.3.title", "Inclusivity & Participation")}
              description={c.t(
                "about.values.3.description",
                "The Institute prioritizes engagement with marginalized populations, including pastoralists, women, youth, and remote communities, recognizing them as essential contributors to knowledge production."
              )}
            />
            <NumberedRow
              index="04"
              title={c.t("about.values.4.title", "Transparency & Accountability")}
              description={c.t(
                "about.values.4.description",
                "Hiraad operates with openness in its governance, partnerships, and outputs, reinforcing public trust and institutional credibility."
              )}
            />
            <NumberedRow
              index="05"
              title={c.t("about.values.5.title", "Policy Impact Orientation")}
              description={c.t(
                "about.values.5.description",
                "Research is designed not only to inform but to influence — through actionable recommendations, stakeholder engagement, and sustained dialogue with decision-makers."
              )}
            />
          </div>
        </div>
      </section>

      <section className="section section--muted about-constituencies">
        <div className="container">
          <SectionIntro
            eyebrow={c.t("about.constituencies.eyebrow", "OUR TARGET")}
            title={c.t("about.constituencies.title", "Who we serve")}
            size="lg"
          />

          <div className="grid grid--three">
            <IconCard
              icon={Landmark}
              title={c.t("about.constituencies.1.title", "Policymakers")}
              description={c.t(
                "about.constituencies.1.description",
                "Hiraad Institute supports evidence-based decision-making by producing objective, policy-oriented research on policy and governance, the peace-conflict nexus, economic development, climate change, history and collective memory, and social cohesion. The Institute provides policy briefs, research reports, panel discussions, and timely recommendations to government institutions, parliamentarians, and policy advisors to strengthen legislation and public policy."
              )}
            />
            <IconCard
              icon={Handshake}
              title={c.t("about.constituencies.2.title", "Stakeholders & Development Partners")}
              description={c.t(
                "about.constituencies.2.description",
                "The Institute collaborates with civil society organizations, development partners, academic institutions, and private sector actors to promote research-informed programming and collective action. Through joint research, dialogue, and knowledge sharing, Hiraad contributes to stronger institutions, sustainable investments, and inclusive regional development."
              )}
            />
            <IconCard
              icon={Users}
              title={c.t("about.constituencies.3.title", "The Public")}
              description={c.t(
                "about.constituencies.3.description",
                "Hiraad is committed to making research accessible through simplified publications, policy briefs, infographics, public forums, panel discussions, and community engagement. By promoting informed public dialogue, the Institute strengthens civic participation, encourages accountability, and supports evidence-based public discourse."
              )}
            />
          </div>
        </div>
      </section>

      <section className="section section--surface about-approach">
        <div className="container">
          <SectionIntro
            eyebrow={c.t("about.approach.eyebrow", "OUR APPROACH")}
            title={c.t("about.approach.title", "The Hiraad Policy\nImpact Cycle")}
            description={c.t(
              "about.approach.description",
              "Hiraad applies a structured, cyclical, and adaptive policy engagement model designed to ensure that research is grounded in local realities, responsive to national priorities, and capable of generating sustained policy impact."
            )}
            size="lg"
          />

          <div className="grid grid--two approach-grid">
            <div className="stack approach-stack">
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.1.number", "01")}</p>
                <h3>{c.t("about.approach.1.title", "Contextual Scoping")}</h3>
                <p>
                  {c.t(
                    "about.approach.1.description",
                    "Field engagement with communities, consultations with policymakers, and review of existing policies to identify real needs."
                  )}
                </p>
              </article>
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.2.number", "02")}</p>
                <h3>{c.t("about.approach.2.title", "Research & Evidence")}</h3>
                <p>
                  {c.t(
                    "about.approach.2.description",
                    "Methodologically sound research with qualitative and quantitative methods, integrating historical and political economy perspectives."
                  )}
                </p>
              </article>
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.3.number", "03")}</p>
                <h3>{c.t("about.approach.3.title", "Analysis & Policy Framing")}</h3>
                <p>
                  {c.t(
                    "about.approach.3.description",
                    "Rigorous analysis identifying patterns, drivers, and feasible policy options within existing constraints."
                  )}
                </p>
              </article>
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.4.number", "04")}</p>
                <h3>{c.t("about.approach.4.title", "Stakeholder Validation")}</h3>
                <p>
                  {c.t(
                    "about.approach.4.description",
                    "Testing assumptions through technical workshops, closed-door briefings, roundtables, and community consultations."
                  )}
                </p>
              </article>
            </div>

            <div className="stack approach-stack">
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.5.number", "05")}</p>
                <h3>{c.t("about.approach.5.title", "Policy Advisory & Dialogue")}</h3>
                <p>
                  {c.t(
                    "about.approach.5.description",
                    "Policy briefs for decision-makers, advisory support, high-level forums, and public dissemination through media and open events."
                  )}
                </p>
              </article>
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.6.number", "06")}</p>
                <h3>{c.t("about.approach.6.title", "Capacity Building")}</h3>
                <p>
                  {c.t(
                    "about.approach.6.description",
                    "Training on policy analysis, support for institutional learning systems, development of tools and frameworks, mentorship and peer learning."
                  )}
                </p>
              </article>
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.7.number", "07")}</p>
                <h3>{c.t("about.approach.7.title", "Monitoring & Learning")}</h3>
                <p>
                  {c.t(
                    "about.approach.7.description",
                    "Tracking uptake of recommendations, evaluating policy outcomes, and documenting lessons for continuous institutional learning."
                  )}
                </p>
              </article>
              <article className="approach-step">
                <p className="approach-step-number">{c.t("about.approach.8.number", "08")}</p>
                <h3>{c.t("about.approach.8.title", "Renewal & Adjustment")}</h3>
                <p>
                  {c.t(
                    "about.approach.8.description",
                    "Strategic reflection informed by changing political, social, and environmental conditions to ensure ongoing relevance."
                  )}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted about-team" id="team">
        <div className="container">
          <SectionIntro
            eyebrow={c.t("about.team.eyebrow", "THE PEOPLE BEHIND HIRAAD")}
            title={c.t("about.team.title", "Our people")}
            description={c.t(
              "about.team.description",
              "Meet the researchers, program team, and interns contributing to Hiraad’s work."
            )}
            size="lg"
          />

          <div className="team-groups">
            <section className="team-group" aria-labelledby="team-program-heading">
              <h3 id="team-program-heading">Admins and programs team</h3>
              <div className="team-grid">
                {programTeam.map((person) => (
                  <TeamPortrait
                    key={person.name}
                    {...person}
                    folder="admin-program"
                    category="Admins and programs team"
                  />
                ))}
              </div>
            </section>

            <section className="team-group" aria-labelledby="team-senior-heading">
              <h3 id="team-senior-heading">Senior researchers</h3>
              <div className="team-grid">
                {seniorResearchers.map((person) => (
                  <TeamPortrait
                    key={person.name}
                    {...person}
                    folder="senior-researchers"
                    category="Senior researcher"
                    detail="bio"
                  />
                ))}
              </div>
            </section>

            <section className="team-group" aria-labelledby="team-interns-heading">
              <h3 id="team-interns-heading">Interns</h3>
              <div className="team-grid">
                {interns.map((person) => (
                  <TeamPortrait
                    key={person.name}
                    {...person}
                    folder="interns"
                    category="Intern"
                    detail="intern"
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <CTASection
        title={c.t("shared.cta.title", "Partner with us to shape\npolicy that matters")}
        description={c.t(
          "shared.cta.description",
          "Whether you are a government institution, international organization, academic partner, or civil society group, we welcome collaboration that strengthens evidence-based policymaking in the Horn of Africa."
        )}
        primaryLabel={c.t("shared.cta.primary", "Get In Touch")}
        primaryHref="/contact"
        secondaryLabel={c.t("shared.cta.secondary", "Subscribe to Updates")}
        secondaryHref="#newsletter"
      />
    </PageShell>
  );
}
