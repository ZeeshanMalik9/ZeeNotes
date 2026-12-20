import React, { useState } from 'react';
import {
    FaExclamationTriangle,
    FaInfoCircle,
    FaCheckCircle,
    FaLightbulb,
    FaWrench,
    FaListOl,
    FaAward,
    FaCalculator
} from 'react-icons/fa';
import CodeEditor from '../ui/CodeEditor';
import TableBlock from './TableBlock';

const escapeHtml = (str) =>
    str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

const formatInlineHtml = (text) => {
    const escaped = escapeHtml(text || '');
    return escaped
        .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-mono text-xs md:text-sm">$1</code>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900 dark:text-white">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
};

const InlineText = ({ text, className = '' }) => (
    <span
        className={className}
        dangerouslySetInnerHTML={{ __html: formatInlineHtml(text) }}
    />
);

const normalizeLanguage = (lang) => {
    if (!lang) return 'text';
    const lower = lang.toLowerCase().trim();
    if (lower === 'plaintext' || lower === 'text' || lower === 'txt') return 'text';
    return lower;
};

const parseMarkdownTable = (lines) => {
    const parseRow = (line) =>
        line
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim());

    if (lines.length < 2) return null;
    const headers = parseRow(lines[0]);
    const rows = lines.slice(2).map(parseRow);
    return { headers, rows };
};

const MarkdownContent = ({ content }) => {
    if (!content) return null;

    // Split out fenced code blocks first
    const segments = [];
    const fenceRegex = /```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = fenceRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
            segments.push({ type: 'text', value: content.slice(lastIndex, match.index) });
        }
        segments.push({
            type: 'code',
            language: normalizeLanguage(match[1]),
            value: match[2].replace(/\r?\n$/, '')
        });
        lastIndex = fenceRegex.lastIndex;
    }
    if (lastIndex < content.length) {
        segments.push({ type: 'text', value: content.slice(lastIndex) });
    }

    const renderTextSegment = (text, segKey) => {
        const lines = text.split(/\r?\n/);
        const elements = [];
        let i = 0;

        while (i < lines.length) {
            const line = lines[i];
            const trimmed = line.trim();

            if (!trimmed) {
                i += 1;
                continue;
            }

            // Markdown table detection
            if (
                trimmed.startsWith('|') &&
                i + 1 < lines.length &&
                /^\|?[\s:-]+\|/.test(lines[i + 1].trim())
            ) {
                const tableLines = [lines[i], lines[i + 1]];
                i += 2;
                while (i < lines.length && lines[i].trim().startsWith('|')) {
                    tableLines.push(lines[i]);
                    i += 1;
                }
                const parsed = parseMarkdownTable(tableLines);
                if (parsed) {
                    elements.push(
                        <div key={`${segKey}-tbl-${i}`} className="my-4">
                            <TableBlock headers={parsed.headers} rows={parsed.rows} />
                        </div>
                    );
                }
                continue;
            }

            // Headings
            const headingMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
            if (headingMatch) {
                const level = headingMatch[1].length;
                const headingText = headingMatch[2];
                const headingStyles = {
                    1: 'text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mt-6 mb-3',
                    2: 'text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400 mt-6 mb-3',
                    3: 'text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 mt-5 mb-2',
                    4: 'text-base md:text-lg font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2'
                };
                elements.push(
                    <div key={`${segKey}-h-${i}`} className={headingStyles[level] || headingStyles[3]}>
                        <InlineText text={headingText} />
                    </div>
                );
                i += 1;
                continue;
            }

            // Unordered list
            if (/^[-*]\s+/.test(trimmed)) {
                const items = [];
                while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
                    items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
                    i += 1;
                }
                elements.push(
                    <ul key={`${segKey}-ul-${i}`} className="list-disc pl-6 space-y-1.5 my-3 text-gray-700 dark:text-gray-300 text-sm md:text-base">
                        {items.map((item, idx) => (
                            <li key={idx}>
                                <InlineText text={item} />
                            </li>
                        ))}
                    </ul>
                );
                continue;
            }

            // Ordered list
            if (/^\d+\.\s+/.test(trimmed)) {
                const items = [];
                while (i < lines.length) {
                    const curr = lines[i].trim();
                    if (/^\d+\.\s+/.test(curr)) {
                        items.push(curr.replace(/^\d+\.\s+/, ''));
                        i += 1;
                    } else if (curr && !/^(#{1,4}\s+|[-*]\s+|\|)/.test(curr) && lines[i].startsWith('   ')) {
                        items[items.length - 1] += ' ' + curr;
                        i += 1;
                    } else {
                        break;
                    }
                }
                elements.push(
                    <ol key={`${segKey}-ol-${i}`} className="list-decimal pl-6 space-y-2 my-3 text-gray-700 dark:text-gray-300 text-sm md:text-base">
                        {items.map((item, idx) => (
                            <li key={idx}>
                                <InlineText text={item} />
                            </li>
                        ))}
                    </ol>
                );
                continue;
            }

            // Paragraph
            const paraLines = [];
            while (
                i < lines.length &&
                lines[i].trim() &&
                !/^(#{1,4}\s+|[-*]\s+|\d+\.\s+|\|)/.test(lines[i].trim())
            ) {
                paraLines.push(lines[i].trim());
                i += 1;
            }
            if (paraLines.length > 0) {
                elements.push(
                    <p key={`${segKey}-p-${i}`} className="my-3 text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">
                        <InlineText text={paraLines.join(' ')} />
                    </p>
                );
            }
        }

        return elements;
    };

    return (
        <div>
            {segments.map((seg, idx) =>
                seg.type === 'code' ? (
                    <CodeEditor
                        key={idx}
                        codeString={seg.value}
                        fileName={seg.language.toUpperCase()}
                        language={seg.language}
                    />
                ) : (
                    <React.Fragment key={idx}>{renderTextSegment(seg.value, idx)}</React.Fragment>
                )
            )}
        </div>
    );
};

const CalloutCard = ({ variant = 'info', title, content }) => {
    const styles = {
        warning: {
            wrapper: 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-600/50',
            iconColor: 'text-amber-600 dark:text-amber-400',
            titleColor: 'text-amber-800 dark:text-amber-300',
            Icon: FaExclamationTriangle
        },
        success: {
            wrapper: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-600/50',
            iconColor: 'text-emerald-600 dark:text-emerald-400',
            titleColor: 'text-emerald-800 dark:text-emerald-300',
            Icon: FaCheckCircle
        },
        info: {
            wrapper: 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-600/50',
            iconColor: 'text-blue-600 dark:text-blue-400',
            titleColor: 'text-blue-800 dark:text-blue-300',
            Icon: FaInfoCircle
        }
    };

    const cfg = styles[variant] || styles.info;
    const { Icon } = cfg;

    return (
        <div className={`my-5 rounded-xl border p-4 md:p-5 flex items-start gap-3.5 ${cfg.wrapper}`}>
            <Icon className={`text-lg mt-0.5 shrink-0 ${cfg.iconColor}`} />
            <div className="min-w-0">
                {title && <div className={`font-bold mb-1 ${cfg.titleColor}`}>{title}</div>}
                <div className="text-sm md:text-base text-gray-700 dark:text-gray-200 leading-relaxed">
                    <InlineText text={content} />
                </div>
            </div>
        </div>
    );
};

const ChecklistCard = ({ title, items = [] }) => {
    const [checked, setChecked] = useState({});

    const toggle = (id) => {
        setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <div className="my-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-900/40 p-5">
            {title && (
                <h4 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <FaCheckCircle className="text-emerald-500" />
                    <span>{title}</span>
                </h4>
            )}
            <div className="space-y-2.5">
                {items.map((item, idx) => {
                    const key = item.id || idx;
                    const isChecked = !!checked[key];
                    return (
                        <button
                            key={key}
                            type="button"
                            onClick={() => toggle(key)}
                            className="w-full flex items-start gap-3 text-left p-2.5 rounded-lg hover:bg-white dark:hover:bg-gray-800/60 transition-colors"
                        >
                            <span
                                className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${isChecked
                                    ? 'bg-emerald-500 border-emerald-500 text-white'
                                    : 'border-gray-300 dark:border-gray-600'
                                    }`}
                            >
                                {isChecked && <span className="text-xs font-bold">✓</span>}
                            </span>
                            <span
                                className={`text-sm md:text-base ${isChecked
                                    ? 'line-through text-gray-400 dark:text-gray-500'
                                    : 'text-gray-700 dark:text-gray-200'
                                    }`}
                            >
                                <InlineText text={item.text} />
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

const QuizCard = ({ title, questions = [] }) => {
    const [selected, setSelected] = useState({});

    return (
        <div className="my-6 rounded-2xl border border-indigo-200 dark:border-indigo-700/50 bg-indigo-50/50 dark:bg-indigo-950/20 p-5 md:p-6">
            {title && (
                <h4 className="text-lg md:text-xl font-bold text-indigo-700 dark:text-indigo-300 mb-5">
                    {title}
                </h4>
            )}
            <div className="space-y-6">
                {questions.map((q, qIdx) => {
                    const qKey = q.id || qIdx;
                    const picked = selected[qKey];
                    const hasPicked = picked !== undefined;

                    return (
                        <div
                            key={qKey}
                            className="rounded-xl bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 p-4 md:p-5"
                        >
                            <p className="font-semibold text-gray-900 dark:text-white mb-3 text-sm md:text-base">
                                {qIdx + 1}. <InlineText text={q.question} />
                            </p>
                            <div className="space-y-2">
                                {q.options.map((opt, optIdx) => {
                                    const isObj = typeof opt === 'object' && opt !== null;
                                    const optVal = isObj ? opt.id : optIdx;
                                    const optText = isObj ? opt.text : opt;
                                    const isCorrect = optVal === q.correctAnswer;
                                    const isChosen = picked === optVal;

                                    let btnStyle =
                                        'border-gray-200 dark:border-gray-700 hover:border-indigo-400 text-gray-700 dark:text-gray-300';
                                    if (hasPicked) {
                                        if (isCorrect) {
                                            btnStyle =
                                                'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 font-medium';
                                        } else if (isChosen) {
                                            btnStyle =
                                                'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-200';
                                        }
                                    }

                                    return (
                                        <button
                                            key={optVal}
                                            type="button"
                                            onClick={() => setSelected((prev) => ({ ...prev, [qKey]: optVal }))}
                                            className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm md:text-base transition-colors ${btnStyle}`}
                                        >
                                            {isObj && (
                                                <span className="font-mono font-bold uppercase mr-2">
                                                    {opt.id})
                                                </span>
                                            )}
                                            <InlineText text={optText} />
                                        </button>
                                    );
                                })}
                            </div>
                            {hasPicked && q.explanation && (
                                <div className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/80 text-xs md:text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                                    <strong className="text-indigo-600 dark:text-indigo-400">Explanation: </strong>
                                    <InlineText text={q.explanation} />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const StructuredBlock = ({ block }) => {
    switch (block.type) {
        case 'paragraph':
            return (
                <p className="my-3 text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">
                    <InlineText text={block.content} />
                </p>
            );

        case 'heading': {
            const level = block.level || 3;
            const styles = {
                2: 'text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400 mt-6 mb-3',
                3: 'text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 mt-5 mb-2',
                4: 'text-base md:text-lg font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2'
            };
            return (
                <div className={styles[level] || styles[3]}>
                    <InlineText text={block.content || block.value} />
                </div>
            );
        }

        case 'markdown':
            return <MarkdownContent content={block.value || block.content} />;

        case 'list':
            return (
                <ul className="my-4 space-y-2.5 pl-5 list-disc text-gray-700 dark:text-gray-300 text-sm md:text-base">
                    {(block.items || []).map((item, idx) => (
                        <li key={idx}>
                            {typeof item === 'string' ? (
                                <InlineText text={item} />
                            ) : (
                                <>
                                    <strong className="text-gray-900 dark:text-white">{item.title}: </strong>
                                    <InlineText text={item.description} />
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            );

        case 'code': {
            const lang = normalizeLanguage(block.language);
            return (
                <CodeEditor
                    codeString={block.content || block.value || ''}
                    fileName={block.filename || lang.toUpperCase()}
                    language={lang}
                />
            );
        }

        case 'table':
            return (
                <div className="my-4">
                    <TableBlock title={block.title} headers={block.headers || []} rows={block.rows || []} />
                </div>
            );

        case 'callout':
            return (
                <CalloutCard
                    variant={block.variant}
                    title={block.title}
                    content={block.content || block.value}
                />
            );

        case 'diagram':
            if (block.nodes) {
                return (
                    <div className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-5">
                        {block.title && (
                            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{block.title}</h4>
                        )}
                        {block.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{block.description}</p>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {block.nodes.map((node, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-xl bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-800/60 p-4 shadow-sm"
                                >
                                    <div className="font-bold text-blue-600 dark:text-blue-400 mb-2">
                                        {node.title}
                                    </div>
                                    <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                                        {(node.items || []).map((it, iIdx) => (
                                            <li key={iIdx}>• {it}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        {block.note && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 italic">{block.note}</p>
                        )}
                    </div>
                );
            }
            return (
                <pre className="my-5 p-4 md:p-5 rounded-xl bg-gray-900 text-emerald-300 font-mono text-xs md:text-sm overflow-x-auto border border-gray-700 leading-relaxed">
                    {block.content}
                </pre>
            );

        case 'concept':
            return (
                <div className="my-4 rounded-xl border border-purple-200 dark:border-purple-700/50 bg-purple-50/70 dark:bg-purple-900/20 p-4 md:p-5 flex items-start gap-3">
                    <FaLightbulb className="text-purple-500 text-lg mt-1 shrink-0" />
                    <div>
                        <div className="font-bold text-purple-900 dark:text-purple-300">{block.title}</div>
                        <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 mt-1">
                            <InlineText text={block.description} />
                        </p>
                    </div>
                </div>
            );

        case 'tool':
            return (
                <div className="my-4 rounded-xl border border-cyan-200 dark:border-cyan-700/50 bg-cyan-50/70 dark:bg-cyan-900/20 p-4 md:p-5 flex items-start gap-3">
                    <FaWrench className="text-cyan-600 dark:text-cyan-400 text-lg mt-1 shrink-0" />
                    <div>
                        <div className="font-bold text-cyan-900 dark:text-cyan-300">{block.name}</div>
                        <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 mt-1">
                            <InlineText text={block.description} />
                        </p>
                    </div>
                </div>
            );

        case 'formula':
            return (
                <div className="my-5 rounded-xl border border-blue-200 dark:border-blue-700/50 bg-blue-50 dark:bg-blue-950/40 p-4 flex items-center gap-3 font-mono text-sm md:text-base font-semibold text-blue-800 dark:text-blue-300">
                    <FaCalculator className="shrink-0" />
                    <span>{block.content}</span>
                </div>
            );

        case 'checklist':
            return <ChecklistCard title={block.title} items={block.items} />;

        case 'quiz':
            return <QuizCard title={block.title} questions={block.questions} />;

        case 'progress':
            return (
                <div className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/40 p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <FaListOl className="text-blue-500" />
                            <span>{block.title}</span>
                        </h4>
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                            {block.completed} / {block.total}
                        </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(block.lessons || []).map((lesson) => (
                            <div
                                key={lesson.number}
                                className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm"
                            >
                                <span className="text-gray-800 dark:text-gray-200">
                                    <strong className="font-mono mr-2 text-blue-600 dark:text-blue-400">
                                        {lesson.number}
                                    </strong>
                                    {lesson.title}
                                </span>
                                <span
                                    className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full ml-2 shrink-0 ${lesson.status === 'completed'
                                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                                        : lesson.status === 'next'
                                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                                            : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
                                        }`}
                                >
                                    {lesson.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            );

        default:
            return null;
    }
};

const RichNotesBlock = ({ data }) => {
    if (!data) return null;

    return (
        <div className="space-y-8">
            {/* Part Header Summary */}
            {(data.subtitle || data.description) && (
                <div className="rounded-2xl bg-white/60 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 p-6 shadow-md">
                    {data.subtitle && (
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                            {data.subtitle}
                        </div>
                    )}
                    {data.description && (
                        <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed">
                            {data.description}
                        </p>
                    )}
                </div>
            )}

            {/* Format B: Part 3 flat content array */}
            {Array.isArray(data.content) && (
                <div className="rounded-2xl bg-white/60 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 p-5 md:p-8 shadow-lg">
                    {data.content.map((block, idx) => (
                        <StructuredBlock key={idx} block={block} />
                    ))}
                </div>
            )}

            {/* Format A (Parts 1-2 markdown sections) & Format C (Parts 4-8 block sections) */}
            {Array.isArray(data.sections) &&
                data.sections.map((section, idx) => (
                    <section
                        key={section.id || idx}
                        className="rounded-2xl bg-white/60 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 p-5 md:p-8 shadow-lg"
                    >
                        {section.title && (
                            <h2 className="text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                                {section.title}
                            </h2>
                        )}
                        {section.description && (
                            <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base mb-4">
                                <InlineText text={section.description} />
                            </p>
                        )}
                        {typeof section.content === 'string' && (
                            <MarkdownContent content={section.content} />
                        )}
                        {Array.isArray(section.blocks) &&
                            section.blocks.map((block, bIdx) => (
                                <StructuredBlock key={bIdx} block={block} />
                            ))}
                        {Array.isArray(section.questions) && (
                            <QuizCard questions={section.questions} />
                        )}
                    </section>
                ))}

            {/* Key Takeaways (Part 4) */}
            {Array.isArray(data.keyTakeaways) && (
                <div className="rounded-2xl bg-white/60 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 p-5 md:p-8 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        Key Takeaways
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {data.keyTakeaways.map((item, idx) => (
                            <div
                                key={idx}
                                className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700"
                            >
                                <div className="font-bold text-blue-600 dark:text-blue-400 mb-1">
                                    {item.term}
                                </div>
                                <div className="text-sm text-gray-700 dark:text-gray-300">
                                    {item.meaning}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Learning Roadmap (Part 5) */}
            {Array.isArray(data.learningRoadmap) && (
                <div className="rounded-2xl bg-white/60 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 p-5 md:p-8 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        Learning Roadmap
                    </h3>
                    <div className="space-y-2.5">
                        {data.learningRoadmap.map((step) => (
                            <div
                                key={step.part}
                                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 text-sm"
                            >
                                <span className="text-gray-800 dark:text-gray-200">
                                    <strong className="text-blue-600 dark:text-blue-400 mr-2">
                                        Part {step.part}:
                                    </strong>
                                    {step.title}
                                </span>
                                <span className="text-xs font-semibold uppercase px-2.5 py-0.5 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                                    {step.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Course Completion (Part 8) */}
            {data.courseCompletion && (
                <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 border border-emerald-200 dark:border-emerald-700/50 p-6 md:p-8 shadow-lg">
                    <h3 className="text-xl md:text-2xl font-bold text-emerald-700 dark:text-emerald-300 mb-3 flex items-center gap-2">
                        <FaAward />
                        <span>{data.courseCompletion.title || 'Curriculum Completed'}</span>
                    </h3>
                    <ul className="space-y-1.5 mb-4 text-sm md:text-base text-gray-700 dark:text-gray-200">
                        {(data.courseCompletion.completedParts || []).map((cp) => (
                            <li key={cp.part}>
                                <strong>Part {cp.part}:</strong> {cp.title}
                            </li>
                        ))}
                    </ul>
                    {data.courseCompletion.nextStep && (
                        <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 border-t border-emerald-200 dark:border-emerald-800/50 pt-3">
                            <strong>Next Step:</strong> {data.courseCompletion.nextStep}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default RichNotesBlock;
