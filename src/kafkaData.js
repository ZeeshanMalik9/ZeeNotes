/* Zee Notes - Apache Kafka & EventFlow Project Data
   Concise topic summaries with direct ChatGPT deep-dive links + full Kafka notes
*/
import part1Notes from './kafkaNotesData/part1.json';
import part2Notes from './kafkaNotesData/part2.json';
import part3Notes from './kafkaNotesData/part3.json';
import part4Notes from './kafkaNotesData/part4.json';
import part5Notes from './kafkaNotesData/part5.json';
import part6Notes from './kafkaNotesData/part6.json';
import part7Notes from './kafkaNotesData/part7.json';
import part8Notes from './kafkaNotesData/part8.json';

export const kafkaCourse = {
    id: 'kafka-mastery',
    title: 'Apache Kafka & Spring Boot',
    description: 'Concise Kafka notes, EventFlow project stages, and interview prep with direct ChatGPT links.',
    icon: 'SiApachekafka',
    externalInterviewUrl: 'https://chatgpt.com/s/t_6b15a3a98250819187537cd3d769d73c',
    topics: [
        // ==========================================
        // OVERVIEW
        // ==========================================
        {
            id: 'kafka-overview',
            section: 'Overview',
            title: 'Course Roadmap & Tracks',
            blocks: [
                {
                    type: 'theory',
                    title: 'How This Course Works',
                    content: `Each topic gives a quick summary in a few words and a direct **ChatGPT link** where you can read the full notes, code, and walkthroughs.

- **Kafka Notes (Parts 1–8)**: Core concepts, Spring Boot integration, system design, reliability, transactions, Avro, and production ops.
- **Project: EventFlow (Stages 1–12)**: Step-by-step Event-Driven E-Commerce Platform covering every class, method, config, and annotation.
- **Interview Prep**: Dedicated Kafka & Spring Boot Q&A session.`
                },
                {
                    type: 'table',
                    title: 'Quick Track Summary',
                    headers: ['Track', 'Scope', 'Focus'],
                    rows: [
                        ['**Kafka Notes**', 'Parts 1 – 8', 'Producers, consumers, internals, patterns & ops'],
                        ['**Project: EventFlow**', 'Stages 1 – 12', 'End-to-end event-driven e-commerce microservices'],
                        ['**Interview Q&A**', 'Full Guide', 'Production scenarios & architecture questions']
                    ]
                },
                {
                    type: 'link',
                    title: 'Start with Part 1 or Interview Q&A',
                    description: 'Jump directly into the first ChatGPT guide or the interview prep chat.',
                    links: [
                        {
                            label: 'Part 1: Kafka & Spring Boot Basics',
                            url: 'https://chatgpt.com/s/t_6b158b88a138819182effea335046acb'
                        },
                        {
                            label: 'Kafka Interview Q&A',
                            url: 'https://chatgpt.com/s/t_6b15a3a98250819187537cd3d769d73c'
                        }
                    ]
                }
            ]
        },

        // ==========================================
        // KAFKA NOTES (PARTS 1 - 8)
        // ==========================================
        {
            id: 'kafka-part-1-basics',
            section: 'Kafka Notes',
            title: 'Part 1: Kafka & Spring Boot Basics',
            blocks: [
                {
                    type: 'theory',
                    title: 'Basics of Kafka Spring Boot Producer & Consumer',
                    content: `Quick intro to Kafka topics, brokers, producers, and consumers wired with Spring Boot (\`KafkaTemplate\` & \`@KafkaListener\`).`
                },
                {
                    type: 'link',
                    title: 'Part 1 ChatGPT Guide',
                    description: 'Learn Kafka fundamentals and your first Spring Boot producer & consumer.',
                    links: [
                        {
                            label: 'Open Part 1 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158b88a138819182effea335046acb'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part1Notes
                }
            ]
        },
        {
            id: 'kafka-part-2-real-world-project',
            section: 'Kafka Notes',
            title: 'Part 2: Real-World Spring Boot Project',
            blocks: [
                {
                    type: 'theory',
                    title: 'Build a Real-World Kafka Project using Spring Boot',
                    content: `Hands-on multi-service event flow using JSON serialization, topic configuration, and clean producer/consumer separation.`
                },
                {
                    type: 'link',
                    title: 'Part 2 ChatGPT Guide',
                    description: 'Walk through building a real-world Spring Boot + Kafka project.',
                    links: [
                        {
                            label: 'Open Part 2 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158bf3184881919bf2069dddf160a9'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part2Notes
                }
            ]
        },
        {
            id: 'kafka-part-3-system-design',
            section: 'Kafka Notes',
            title: 'Part 3: Kafka System Design',
            blocks: [
                {
                    type: 'theory',
                    title: 'How Kafka Works in Real Production Systems',
                    content: `Partitions, replication, ISR, consumer groups, rebalancing, offsets, and log segments under production scale.`
                },
                {
                    type: 'link',
                    title: 'Part 3 ChatGPT Guide',
                    description: 'Explore Kafka internals and production system design.',
                    links: [
                        {
                            label: 'Open Part 3 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158c68801081919449cc33184eb739'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part3Notes
                }
            ]
        },
        {
            id: 'kafka-part-4-reliability',
            section: 'Kafka Notes',
            title: 'Part 4: Retry, DLT & Idempotency',
            blocks: [
                {
                    type: 'theory',
                    title: 'Retry, Dead Letter Topics (DLT), Idempotency & Inventory Concurrency',
                    content: `Handling transient vs poison-pill failures, non-blocking retries, DLT routing, idempotent consumers, and concurrent stock updates.`
                },
                {
                    type: 'link',
                    title: 'Part 4 ChatGPT Guide',
                    description: 'Master fault tolerance, DLT, idempotency, and concurrency.',
                    links: [
                        {
                            label: 'Open Part 4 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158caf95d0819186d5cd389bade411'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part4Notes
                }
            ]
        },
        {
            id: 'kafka-part-5-outbox-inbox-debezium',
            section: 'Kafka Notes',
            title: 'Part 5: Outbox, Inbox & Debezium',
            blocks: [
                {
                    type: 'theory',
                    title: 'Transactional Outbox Pattern, Inbox Pattern & Debezium',
                    content: `Solve dual-write failures between DB and Kafka using atomic Outbox/Inbox tables and CDC streaming via Debezium.`
                },
                {
                    type: 'link',
                    title: 'Part 5 ChatGPT Guide',
                    description: 'Learn Outbox, Inbox, and Debezium CDC patterns.',
                    links: [
                        {
                            label: 'Open Part 5 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158ce5134c8191bd24ed330b4f35a4'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part5Notes
                }
            ]
        },
        {
            id: 'kafka-part-6-transactions',
            section: 'Kafka Notes',
            title: 'Part 6: Kafka Transactions & EOS',
            blocks: [
                {
                    type: 'theory',
                    title: 'Kafka Transactions, Exactly-Once Semantics & Spring Boot',
                    content: `Idempotent producers, \`transactional.id\`, consume-transform-produce flows, and \`read_committed\` isolation.`
                },
                {
                    type: 'link',
                    title: 'Part 6 ChatGPT Guide',
                    description: 'Deep dive into Exactly-Once Semantics (EOS) and Kafka transactions.',
                    links: [
                        {
                            label: 'Open Part 6 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158d1b26e88191a953368894aa611d'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part6Notes
                }
            ]
        },
        {
            id: 'kafka-part-7-schema-registry-avro',
            section: 'Kafka Notes',
            title: 'Part 7: Schema Registry & Avro',
            blocks: [
                {
                    type: 'theory',
                    title: 'Schema Registry, Apache Avro & Event Evolution',
                    content: `Compact binary contracts, backward/forward/full compatibility rules, and safe event schema evolution.`
                },
                {
                    type: 'link',
                    title: 'Part 7 ChatGPT Guide',
                    description: 'Learn Avro schemas, Schema Registry, and version compatibility.',
                    links: [
                        {
                            label: 'Open Part 7 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158d6ac0f48191889683055e5ed539'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part7Notes
                }
            ]
        },
        {
            id: 'kafka-part-8-performance-deployment',
            section: 'Kafka Notes',
            title: 'Part 8: Performance & Production Ops',
            blocks: [
                {
                    type: 'theory',
                    title: 'Performance, Monitoring, Troubleshooting & Production Deployment',
                    content: `Throughput tuning, consumer lag tracking, metrics, common failure playbooks, and production deployment practices.`
                },
                {
                    type: 'link',
                    title: 'Part 8 ChatGPT Guide',
                    description: 'Optimize, monitor, troubleshoot, and deploy Kafka in production.',
                    links: [
                        {
                            label: 'Open Part 8 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158dc9eb6c819192e22aca0b409a9e'
                        }
                    ]
                },
                {
                    type: 'notes',
                    data: part8Notes
                }
            ]
        },

        // ==========================================
        // PROJECT: EVENTFLOW (STAGES 1 - 12)
        // ==========================================
        {
            id: 'eventflow-stage-1-setup',
            section: 'Project: EventFlow',
            title: 'Stage 1: Infrastructure & Setup',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 1: Infrastructure & Project Setup',
                    content: `Docker, Kafka KRaft, MySQL, Kafka UI, Maven, and base project configuration. **Start the EventFlow build here.**`
                },
                {
                    type: 'link',
                    title: 'Stage 1 ChatGPT Implementation',
                    description: 'Set up Docker, Kafka KRaft, MySQL, Kafka UI, and Maven modules.',
                    links: [
                        {
                            label: 'Open Stage 1 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158edbc9e88191818472eca66ab49c'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-2-order-service',
            section: 'Project: EventFlow',
            title: 'Stage 2: Order Service',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 2: Order Service',
                    content: `REST API, entity, repository, DTOs, Kafka producer, and JSON order events.`
                },
                {
                    type: 'link',
                    title: 'Stage 2 ChatGPT Implementation',
                    description: 'Build the Order Service producer and REST endpoints.',
                    links: [
                        {
                            label: 'Open Stage 2 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b158f90b51c8191b68c0e712e7a4ef6'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-3-inventory-service',
            section: 'Project: EventFlow',
            title: 'Stage 3: Inventory Service',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 3: Inventory Service',
                    content: `Kafka consumer, consumer groups, partitions, offsets, and stock reservation.`
                },
                {
                    type: 'link',
                    title: 'Stage 3 ChatGPT Implementation',
                    description: 'Implement the Inventory Service consumer and stock reservation.',
                    links: [
                        {
                            label: 'Open Stage 3 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b159bb4cc20819191640d06ea469287'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-4-payment-notification',
            section: 'Project: EventFlow',
            title: 'Stage 4: Payment & Notification',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 4: Payment & Notification Services',
                    content: `Multiple independent consumers, event-driven workflow, and inter-service communication.`
                },
                {
                    type: 'link',
                    title: 'Stage 4 ChatGPT Implementation',
                    description: 'Add Payment and Notification services reacting to events.',
                    links: [
                        {
                            label: 'Open Stage 4 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b159cbd37748191992854ceb94d0b9f'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-5-reliability',
            section: 'Project: EventFlow',
            title: 'Stage 5: Retry, DLT & Idempotency',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 5: Kafka Reliability',
                    content: `Retries, error handlers, Dead Letter Topics (DLT), idempotency, and duplicate event handling.`
                },
                {
                    type: 'link',
                    title: 'Stage 5 ChatGPT Implementation',
                    description: 'Harden EventFlow with retries, DLT, and idempotent processing.',
                    links: [
                        {
                            label: 'Open Stage 5 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b159d5f915c81918e6bb53abd2e5646'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-6-outbox-inbox',
            section: 'Project: EventFlow',
            title: 'Stage 6: Outbox & Inbox',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 6: Outbox and Inbox',
                    content: `MySQL local transactions, scheduled publisher, and reliable event persistence (split into Stage 6A and Stage 6B).`
                },
                {
                    type: 'link',
                    title: 'Stage 6A & 6B ChatGPT Implementation',
                    description: 'Follow both parts to implement Outbox and Inbox reliability.',
                    links: [
                        {
                            label: 'Open Stage 6A in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b159e1d83248191a9770913d50bf608'
                        },
                        {
                            label: 'Open Stage 6B in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b159ea34ed48191bafd497904c77177'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-7-debezium',
            section: 'Project: EventFlow',
            title: 'Stage 7: Debezium CDC',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 7: Debezium',
                    content: `MySQL binlog streaming, Change Data Capture (CDC), and automatic Outbox event publishing.`
                },
                {
                    type: 'link',
                    title: 'Stage 7 ChatGPT Implementation',
                    description: 'Replace polling with Debezium CDC on the MySQL binlog.',
                    links: [
                        {
                            label: 'Open Stage 7 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b159f535b7081919aaa78a01350ca7c'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-8-transactions',
            section: 'Project: EventFlow',
            title: 'Stage 8: Kafka Transactions',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 8: Kafka Transactions',
                    content: `Transactional producer, atomic consume-transform-produce pipelines, and \`read_committed\` consumers.`
                },
                {
                    type: 'link',
                    title: 'Stage 8 ChatGPT Implementation',
                    description: 'Configure Kafka transactions and read_committed isolation.',
                    links: [
                        {
                            label: 'Open Stage 8 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b159fd18f9481918c3e51a7448bec84'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-9-avro-schema-registry',
            section: 'Project: EventFlow',
            title: 'Stage 9: Avro & Schema Registry',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 9: Avro & Schema Registry',
                    content: `Schema evolution, compatibility modes, and Maven-generated Avro Java classes.`
                },
                {
                    type: 'link',
                    title: 'Stage 9 ChatGPT Implementation',
                    description: 'Migrate EventFlow events to Avro and Confluent Schema Registry.',
                    links: [
                        {
                            label: 'Open Stage 9 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b15a07b5c2c8191a8cb448ca73f42d1'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-10-performance',
            section: 'Project: EventFlow',
            title: 'Stage 10: Performance Optimization',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 10: Performance Optimization',
                    content: `Producer batching, compression, consumer concurrency, high throughput, and consumer lag control.`
                },
                {
                    type: 'link',
                    title: 'Stage 10 ChatGPT Implementation',
                    description: 'Tune EventFlow throughput, batching, compression, and concurrency.',
                    links: [
                        {
                            label: 'Open Stage 10 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b15a1011fd8819194c327eaa2271dab'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-11-monitoring-security',
            section: 'Project: EventFlow',
            title: 'Stage 11: Monitoring & Security',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 11: Monitoring and Security',
                    content: `Prometheus, Grafana, JMX metrics, Kafka UI, plus TLS encryption, SASL auth, and ACLs.`
                },
                {
                    type: 'link',
                    title: 'Stage 11 ChatGPT Implementation',
                    description: 'Add observability dashboards and lock down Kafka with TLS, SASL & ACLs.',
                    links: [
                        {
                            label: 'Open Stage 11 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b15a2041c80819196e24bcdc80de3dd'
                        }
                    ]
                }
            ]
        },
        {
            id: 'eventflow-stage-12-production-testing',
            section: 'Project: EventFlow',
            title: 'Stage 12: Production Testing',
            blocks: [
                {
                    type: 'theory',
                    title: 'EventFlow — Stage 12: Production Testing',
                    content: `Failure simulations, broker outages, consumer restarts, duplicate events, and final architecture review.`
                },
                {
                    type: 'link',
                    title: 'Stage 12 ChatGPT Implementation',
                    description: 'Run chaos tests and review the complete EventFlow production architecture.',
                    links: [
                        {
                            label: 'Open Stage 12 in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b15a28dd3308191bbb29e9430ae88e3'
                        }
                    ]
                }
            ]
        },

        // ==========================================
        // INTERVIEW PREP
        // ==========================================
        {
            id: 'kafka-interview-qa',
            section: 'Interview Prep',
            title: 'Kafka Interview Questions & Answers',
            blocks: [
                {
                    type: 'theory',
                    title: 'Kafka & Spring Boot Interview Q&A',
                    content: `Curated interview questions and answers covering Kafka internals, delivery guarantees, Spring Boot patterns, Outbox/CDC, and production troubleshooting.`
                },
                {
                    type: 'link',
                    title: 'Interview Questions & Answers on ChatGPT',
                    description: 'Practice all Kafka interview questions and answers directly in ChatGPT.',
                    links: [
                        {
                            label: 'Open Interview Q&A in ChatGPT',
                            url: 'https://chatgpt.com/s/t_6b15a3a98250819187537cd3d769d73c'
                        }
                    ]
                }
            ]
        }
    ]
};
