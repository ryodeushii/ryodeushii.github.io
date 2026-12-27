export interface Role {
	company: string;
	title: string;
	location?: string;
	start: string;
	end: string;
	summary: string;
	highlights: string[];
	stack: string[];
}

export const profile = {
	name: "Evgeny Kapusta",
	handle: "ryodeushii",
	title: "Senior Software Engineer",
	location: "Warsaw, Poland",
	email: "me@evgenykapusta.dev",
	links: {
		github: "https://github.com/ryodeushii",
		linkedin: "https://www.linkedin.com/in/eugenekapusta/",
		coffee: "https://buymeacoffee.com/ryodeushii",
	},
	about:
		"Backend engineer with 10+ years of experience, mostly in Node.js, TypeScript and Go. At Viessmann / Carrier Global, I build the IoT services that connect, provision and manage HVAC equipment. Before that, I worked on trade execution, real-time logistics and search. Outside work, I maintain custom firmware for four NuPhy keyboards, cutting average USB key latency on the Gem80 from about 9.4 ms to 1.5 ms. I also reverse-engineer USB devices, from oscilloscopes to audio interfaces.",
};

export const skills: Record<string, string[]> = {
	Languages: ["TypeScript", "JavaScript", "Go", "C", "Rust"],
	Backend: ["Node.js", "Express", "Fastify", "NestJS", "Gin", "Echo", "Fiber"],
	Messaging: [
		"MQTT",
		"RabbitMQ",
		"EMQX",
		"Azure IoT Hub",
		"MQTT-SN",
		"Amazon SQS",
		"WebSockets",
	],
	APIs: ["REST", "GraphQL", "gRPC"],
	Data: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch"],
	Infrastructure: ["Docker", "Kubernetes", "Terraform", "GCP", "AWS"],
	"CI/CD": ["GitHub Actions", "Jenkins", "CircleCI", "GitLab CI"],
	Frontend: ["React", "Next.js", "Angular"],
};

export const roles: Role[] = [
	{
		company: "Viessmann / Carrier Global",
		title: "Senior Software Engineer",
		location: "Warsaw, Poland",
		start: "Jan 2023",
		end: "Present",
		summary:
			"Connectivity services for an IoT platform that processes millions of events from HVAC equipment worldwide every day.",
		highlights: [
			"Led the architecture and design of a lower-cost MQTT backend on RabbitMQ with custom device twin management (migration in progress)",
			"Led the architecture and design work to standardize services on NestJS and shared libraries, with a monorepo for tools and libraries",
			"Refactored testing across projects and did most of the work to shrink Docker images and improve delivery reliability",
			"Designed the connectivity, access-control and traffic-forwarding pipelines that let the mobile apps monitor and control devices in real time",
			"Built device provisioning and onboarding workflows that reduce manual setup for large fleets",
			"Earlier, built an in-house MQTT-SN broker for resource-constrained devices and high-throughput MQTT routing on EMQX (both since replaced)",
		],
		stack: [
			"Node.js",
			"TypeScript",
			"NestJS",
			"RabbitMQ",
			"MQTT",
			"MongoDB",
			"PostgreSQL",
			"Redis",
			"Docker",
			"Kubernetes",
			"Jenkins",
		],
	},
	{
		company: "Bazar Development",
		title: "Senior Software Engineer",
		start: "Aug 2021",
		end: "Jan 2023",
		summary:
			"Backend for a grocery delivery platform that promised delivery within 15–25 minutes.",
		highlights: [
			"Introduced Go services (Echo) alongside Node.js for performance-critical order processing",
			"Built real-time order tracking over WebSockets so customers could follow each order through fulfillment",
			"Built full-text and faceted search for inventory and the product catalog on Elasticsearch",
			"Automated builds and releases with GitHub Actions",
		],
		stack: [
			"Go",
			"Echo",
			"Node.js",
			"Express",
			"TypeScript",
			"MariaDB",
			"Redis",
			"Elasticsearch",
			"WebSockets",
		],
	},
	{
		company: "Bokadirekt",
		title: "Senior Software Engineer",
		start: "Mar 2021",
		end: "Aug 2021",
		summary:
			"Sweden's largest beauty and health booking platform at the time, with 4M+ monthly consumers and 20,000+ specialists.",
		highlights: [
			"Built location-based specialist search on Elasticsearch",
			"Moved high-volume booking work off the request path into asynchronous Amazon SQS queues",
			"Automated container builds to Amazon ECR and service deployments to Amazon ECS via CircleCI",
		],
		stack: [
			"Node.js",
			"Express",
			"MySQL",
			"Redis",
			"Amazon SQS",
			"Elasticsearch",
			"Amazon ECS",
			"CircleCI",
		],
	},
	{
		company: "Coinmatics",
		title: "Senior Software Engineer",
		start: "Apr 2020",
		end: "Feb 2021",
		summary:
			"Crypto copy-trading platform that automatically mirrors experienced traders' strategies in investors' accounts.",
		highlights: [
			"Designed and built the low-latency trade execution engine in Go",
			"Integrated multiple exchange APIs for real-time execution and portfolio sync",
			"Ran the microservices on Docker Swarm with GitOps deployments",
		],
		stack: [
			"Go",
			"Gin",
			"Echo",
			"Node.js",
			"TypeScript",
			"NestJS",
			"MongoDB",
			"PostgreSQL",
			"RabbitMQ",
			"Redis",
		],
	},
	{
		company: "Total Keto Diet",
		title: "Senior Software Engineer",
		start: "Nov 2019",
		end: "Mar 2020",
		summary:
			"Backend for a mobile nutrition app that generates personalized meal plans.",
		highlights: [
			"Built the Go service that generates personalized 7–40 day meal plans from users' calorie targets and a large recipe database",
			"Moved plan generation into a separate service to reduce latency under load",
			"Built the mobile APIs for barcode scanning, food tracking, weight logging and goal tracking, and integrated Google and Facebook sign-in",
		],
		stack: [
			"Go",
			"Gin",
			"Node.js",
			"Express",
			"MongoDB",
			"React Native",
			"Firebase",
		],
	},
	{
		company: "Equeum",
		title: "Senior Software Engineer",
		start: "Feb 2018",
		end: "Nov 2019",
		summary:
			"Financial analytics platform with real-time data ingestion, processing and visualization.",
		highlights: [
			"Built strongly typed gRPC microservices in Go",
			"Designed the event-driven processing pipeline on RabbitMQ, decoupling producers from consumers",
			"Ran the data pipeline on Google Kubernetes Engine (GKE)",
			"Integrated Auth0 for platform-wide identity and access management",
		],
		stack: [
			"Go",
			"gRPC",
			"Node.js",
			"TypeScript",
			"PostgreSQL",
			"RabbitMQ",
			"Kubernetes",
			"GCP",
			"Auth0",
		],
	},
	{
		company: "Online Bus Station",
		title: "Software Engineer",
		start: "May 2015",
		end: "Dec 2017",
		summary:
			"Intercity bus ticketing, end to end: backend, passenger web app, driver app and dispatcher panel.",
		highlights: [
			"Built real-time seat reservation over Socket.IO that prevented double booking under concurrent load",
			"Shipped React Native apps for drivers and passengers",
			"Built role-based access for passengers, drivers, dispatchers and administrators",
		],
		stack: [
			"Go",
			"Gin",
			"Node.js",
			"Sails.js",
			"MongoDB",
			"Redis",
			"React Native",
			"Socket.IO",
		],
	},
];

export const education = [
	{
		degree: "Master of Science in Computer Science",
		school: "Belarusian National Technical University",
	},
];

export const languages = [
	{ name: "English", level: "C1" },
	{ name: "Russian", level: "Native" },
	{ name: "Belarusian", level: "Native" },
];
