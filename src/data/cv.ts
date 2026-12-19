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
		"Senior Software Engineer with 10+ years designing and delivering scalable backend systems, IoT platforms and distributed microservices. Node.js, TypeScript and Go, with GraphQL, gRPC and event-driven architectures. Strong DevOps background: Kubernetes, Docker, CI/CD, GCP and AWS.",
};

export const skills: Record<string, string[]> = {
	Languages: ["TypeScript", "JavaScript", "Go", "Node.js"],
	Backend: ["Express", "Fastify", "NestJS", "Gin", "Echo", "Fiber"],
	Frontend: ["React", "Next.js", "Angular", "Redux"],
	Data: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch"],
	Protocols: ["REST", "GraphQL", "gRPC", "WebSockets", "MQTT", "RabbitMQ"],
	Infrastructure: ["Docker", "Kubernetes", "Terraform", "GCP", "AWS"],
	"CI/CD": ["GitHub Actions", "Jenkins", "CircleCI", "GitLab CI"],
};

export const roles: Role[] = [
	{
		company: "Viessmann / Carrier Global",
		title: "Senior Software Engineer",
		location: "Warsaw, Poland",
		start: "Jan 2023",
		end: "Present",
		summary:
			"IoT infrastructure processing millions of HVAC device events daily across global markets.",
		highlights: [
			"Designed device connectivity, access-control and traffic-forwarding pipelines that let users monitor and manage devices in real time from mobile apps",
			"Built high-throughput MQTT message routing with EMQX and an in-house MQTT-SN broker for resource-constrained devices",
			"Deployed and operated microservices on Kubernetes with Jenkins-based CI/CD",
			"Implemented device provisioning and onboarding workflows for large device fleets",
		],
		stack: [
			"Node.js",
			"TypeScript",
			"RabbitMQ",
			"MongoDB",
			"PostgreSQL",
			"Redis",
			"EMQX",
			"MQTT-SN",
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
			"Backend for a rapid grocery delivery platform with a 15–25 minute delivery SLA.",
		highlights: [
			"Built real-time order tracking over WebSockets",
			"Implemented inventory and catalog search on Elasticsearch with full-text and faceted discovery",
			"Introduced Go (Echo) services for performance-critical order-processing paths",
			"Automated CI/CD with GitHub Actions",
		],
		stack: [
			"Node.js",
			"Express",
			"Go",
			"Echo",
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
			"Sweden's largest beauty and health booking platform: 4M+ monthly consumers, 20,000+ specialists.",
		highlights: [
			"Built geolocation-based specialist search on Elasticsearch",
			"Moved high-volume booking workflows off the request path with Amazon SQS",
			"Managed containerized deployments on Amazon ECS/ECR with CircleCI",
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
			"Crypto copy-trading platform that replicates experienced traders' strategies.",
		highlights: [
			"Designed a low-latency trade execution engine in Go",
			"Integrated multiple exchange APIs for real-time execution and portfolio sync",
			"Ran microservices on Docker Swarm with GitOps deployments",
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
		summary: "Personalized meal-plan generation and mobile backend.",
		highlights: [
			"Built a Go service generating personalized 7–40 day meal plans from caloric goals",
			"Split plan computation into its own microservice to cut latency under load",
			"Developed mobile APIs for barcode scanning, food tracking and goals; Google and Facebook OAuth",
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
			"Financial analytics platform with real-time data ingestion and processing.",
		highlights: [
			"Built gRPC-based Go microservices",
			"Ran the platform on GCP/GKE with Kubernetes",
			"Designed event-driven processing on RabbitMQ",
			"Integrated Auth0 for identity and access management",
		],
		stack: [
			"Node.js",
			"TypeScript",
			"Go",
			"gRPC",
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
			"Full-stack intercity bus ticketing: backend, passenger web app, driver app and dispatcher panel.",
		highlights: [
			"Built real-time seat reservation over Socket.io that prevents double booking",
			"Delivered React Native apps for drivers and passengers",
			"Implemented role-based access for passengers, drivers, dispatchers and administrators",
		],
		stack: [
			"Go",
			"Gin",
			"Node.js",
			"Sails.js",
			"MongoDB",
			"Redis",
			"React Native",
			"Socket.io",
		],
	},
];

export const education = [
	{
		degree: "Master of Science",
		school: "Belarusian National Technical University",
	},
];

export const languages = [
	{ name: "English", level: "C1" },
	{ name: "Russian", level: "Native" },
	{ name: "Belarusian", level: "Native" },
];
