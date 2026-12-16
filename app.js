const data = window.SITE_DATA;

const setText = (id, value) => {
  const element = document.getElementById(id);
  if (element && value !== undefined) element.textContent = value;
};

const setLink = (id, href) => {
  const element = document.getElementById(id);
  if (!element) return;
  if (href) element.href = href;
};

document.title = data.name;
document.querySelector('meta[name="description"]').content = data.intro;
setText("brand-name", data.shortName || data.name);
setText("hero-eyebrow", data.eyebrow);
document.getElementById("hero-title").innerHTML = data.heroTitle;
setText("hero-intro", data.intro);

const about = document.getElementById("about-copy");
about.replaceChildren(...data.description.map((paragraph) => {
  const p = document.createElement("p");
  p.textContent = paragraph;
  return p;
}));

setText("latest-kicker", data.latest.kicker);
setText("latest-title", data.latest.title);
setText("latest-venue", data.latest.venue);
setText("latest-date", data.latest.date);
setText("latest-location", data.latest.location);
setLink("latest-button", data.latest.url);
setLink("latest-site-link", data.latest.url);
const latestTaskLinks = document.getElementById("latest-task-links");
(data.latest.sharedTasks || []).forEach((sharedTask) => {
  const task = document.createElement("a");
  task.className = "task-button";
  task.href = sharedTask.url;
  task.textContent = `${sharedTask.label} ↗`;
  latestTaskLinks.append(task);
});

const list = document.getElementById("workshop-list");
data.pastWorkshops.forEach((workshopGroup) => {
  const row = document.createElement("article");
  row.className = "workshop-row";

  const year = document.createElement("div");
  year.className = "workshop-year";
  year.textContent = workshopGroup.year;

  const events = document.createElement("div");
  events.className = "workshop-events";

  (workshopGroup.events || [workshopGroup]).forEach((workshop) => {
    const event = document.createElement("section");
    event.className = "workshop-event";

    const info = document.createElement("div");
    const series = document.createElement("p");
    series.className = "workshop-series";
    series.textContent = workshop.series || "Workshop";
    const name = document.createElement("p");
    name.className = "workshop-name";
    name.textContent = workshop.title;
    const meta = document.createElement("p");
    meta.className = "workshop-meta";
    meta.textContent = [workshop.venue, workshop.location].filter(Boolean).join(" · ");
    info.append(series, name, meta);

    const links = document.createElement("div");
    links.className = "row-links";
    const site = document.createElement("a");
    site.href = workshop.url;
    site.textContent = "Workshop ↗";
    links.append(site);
    (workshop.sharedTasks || []).forEach((sharedTask) => {
      const task = document.createElement("a");
      task.href = sharedTask.url;
      task.textContent = `${sharedTask.label} ↗`;
      links.append(task);
    });
    event.append(info, links);
    events.append(event);
  });

  row.append(year, events);
  list.append(row);
});

setText("footer-title", data.name);
setText("footer-tagline", data.tagline);
setText("copyright-name", data.name);
setText("year", new Date().getFullYear());
setLink("footer-email", `mailto:${data.contactEmail}`);
setLink("footer-github", data.githubUrl);
