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
		"Backend engineer with 10+ years in Node.js, TypeScript and Go. Today I build device connectivity for HVAC equipment at Viessmann / Carrier: an MQTT-SN broker, message routing on EMQX and fleet provisioning. Before that, trade execution, real-time logistics and search. Outside work I maintain custom firmware for four NuPhy keyboards, reducing average USB key latency on the Gem80 from about 9.4 ms to 1.5 ms, and reverse-engineer USB hardware, from oscilloscopes to audio interfaces.",
};

export const skills: Record<string, string[]> = {
	Languages: ["TypeScript", "JavaScript", "Go", "C", "Rust"],
	Backend: ["Node.js", "Express", "Fastify", "NestJS", "Gin", "Echo", "Fiber"],
	Messaging: [
		"MQTT",
		"MQTT-SN",
		"EMQX",
		"RabbitMQ",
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
			"Device connectivity for an IoT platform that handles millions of HVAC device events a day across global markets.",
		highlights: [
			"Built an in-house MQTT-SN broker that brings resource-constrained devices onto the platform",
			"Built high-throughput MQTT message routing on EMQX",
			"Designed the connectivity, access-control and traffic-forwarding pipelines behind real-time device monitoring and control in the mobile apps",
			"Built device provisioning and onboarding workflows that cut manual setup for large fleets",
			"Run the services on Kubernetes with Jenkins-based CI/CD",
		],
		stack: [
			"Node.js",
			"TypeScript",
			"EMQX",
			"MQTT-SN",
			"RabbitMQ",
			"MongoDB",
			"PostgreSQL",
			"Redis",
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
			"Backend for a grocery delivery platform working to a 15–25 minute delivery SLA.",
		highlights: [
			"Introduced Go (Echo) services alongside Node.js for the performance-critical order-processing paths",
			"Built real-time order tracking over WebSockets, so customers see fulfillment as it happens",
			"Built inventory and catalog search on Elasticsearch with full-text and faceted discovery",
			"Automated build and release with GitHub Actions",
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
			"Sweden's largest beauty and health booking platform: 4M+ monthly consumers and 20,000+ specialists.",
		highlights: [
			"Built geolocation-based specialist search on Elasticsearch",
			"Moved high-volume booking work off the request path onto Amazon SQS",
			"Shipped containerized services to Amazon ECS/ECR through CircleCI",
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
			"Crypto copy-trading: investors' accounts automatically mirror experienced traders' strategies.",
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
		summary: "Personalized meal plans and the mobile app backend.",
		highlights: [
			"Built the Go service that generates personalized 7–40 day meal plans from caloric goals and a large recipe database",
			"Split plan generation into its own microservice to cut latency under load",
			"Built the mobile APIs for barcode scanning, food tracking, weight logging and goals, with Google and Facebook sign-in",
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
			"Ran the data pipeline on GCP/GKE with Kubernetes",
			"Integrated Auth0 for identity and access across the platform",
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
			"Built real-time seat reservation over Socket.io that prevents double booking under concurrent load",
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
