// Copyright (c) Meta Platforms, Inc. and affiliates.

'use client';

import {useRef, useState, type CSSProperties} from 'react';
import {useRouter} from 'next/navigation';

import {AppBar} from '@/components/AppBar';
import {wines} from '@/data/wines';
import {regions} from '@/data/regions';
import {grapes} from '@/data/grapes';
import {TYPE_LABEL} from '@/data/types';

import {Layout, LayoutContent, VStack, HStack} from '@astryxdesign/core/Layout';
import {Text, Heading} from '@astryxdesign/core/Text';
import {
  ChatComposer,
  ChatComposerDrawer,
  ChatComposerInput,
  ChatDictationButton,
  useChatDictation,
  type ChatComposerInputHandle,
  type ChatComposerTrigger,
} from '@astryxdesign/core/Chat';
import {
  createStaticSource,
  TypeaheadItem,
  type SearchableItem,
} from '@astryxdesign/core/Typeahead';
import {ToggleButton, ToggleButtonGroup} from '@astryxdesign/core/ToggleButton';
import {Token} from '@astryxdesign/core/Token';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {Grid} from '@astryxdesign/core/Grid';
import {Icon} from '@astryxdesign/core/Icon';
import {DropdownMenu, DropdownMenuItem} from '@astryxdesign/core/DropdownMenu';
import {
  SparklesIcon,
  MagnifyingGlassIcon,
  BookOpenIcon,
  ArchiveBoxIcon,
  HeartIcon,
  MapPinIcon,
  AtSymbolIcon,
  Cog6ToothIcon,
  ClockIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline';

const pageStyle: CSSProperties = {minHeight: '100%'};
const composerInput: CSSProperties = {minHeight: 84};
const categories: CSSProperties = {paddingInline: 'var(--spacing-3)'};

const CATEGORY_SUGGESTIONS: Record<
  string,
  Array<{heading: string; body: string; prompt: string}>
> = {
  pairings: [
    {
      heading: 'Match tonight’s dinner',
      body: 'Tell me what you’re cooking and I’ll pick a bottle',
      prompt: 'I’m making roast lamb for dinner — what Australian wine should I pour?',
    },
    {
      heading: 'Cheese board picks',
      body: 'Three wines that play nicely with a mixed platter',
      prompt: 'Suggest three Australian wines for a cheese board with brie, cheddar and blue',
    },
    {
      heading: 'BBQ & Shiraz',
      body: 'Classic Aussie pairings for the grill',
      prompt: 'What Shiraz works best with BBQ sausages and grilled corn?',
    },
    {
      heading: 'Seafood & white wine',
      body: 'Light, crisp matches for fish and shellfish',
      prompt: 'I’m serving grilled barramundi — recommend an Australian white wine',
    },
  ],
  recommend: [
    {
      heading: 'Under $30 red',
      body: 'Great everyday bottles that punch above their price',
      prompt: 'Recommend an Australian red wine under $30 for weeknight drinking',
    },
    {
      heading: 'Special occasion splurge',
      body: 'Worth-the-wait bottles for a celebration',
      prompt: 'Suggest a premium Australian wine worth splurging on for an anniversary',
    },
    {
      heading: 'Gateway to Pinot Noir',
      body: 'An approachable intro to light, silky reds',
      prompt: 'I usually drink white wine — recommend an approachable Australian Pinot Noir to try',
    },
    {
      heading: 'Summer picnic wine',
      body: 'Easy-drinking bottles to chill and share outdoors',
      prompt: 'What’s a crowd-pleasing Australian wine for a summer picnic?',
    },
  ],
  learn: [
    {
      heading: 'What is terroir?',
      body: 'Plain-English explainer — no jargon required',
      prompt: 'Explain terroir in simple terms with an Australian example',
    },
    {
      heading: 'Barossa vs McLaren Vale',
      body: 'How two South Australian regions differ in style',
      prompt: 'Compare Barossa Valley and McLaren Vale Shiraz — what should I expect from each?',
    },
    {
      heading: 'How to taste wine',
      body: 'The four-step method in beginner-friendly language',
      prompt: 'Walk me through how to taste wine like a sommelier, step by step',
    },
    {
      heading: 'Why Coonawarra Cabernet?',
      body: 'What makes terra rossa soil so special',
      prompt: 'Why is Coonawarra famous for Cabernet Sauvignon?',
    },
  ],
  cellar: [
    {
      heading: 'What to drink now',
      body: 'Pick the best bottle from what you’ve saved',
      prompt: 'Look at my cellar and tell me which wine I should open this weekend',
    },
    {
      heading: 'Fill a gap',
      body: 'Spot what’s missing from your collection',
      prompt: 'Based on my cellar, what style of wine am I missing?',
    },
    {
      heading: 'Compare two bottles',
      body: 'Side-by-side tasting notes for wines you own',
      prompt: 'Compare the Penfolds Koonunga Hill Shiraz and St Hallett Blackwell in my cellar',
    },
    {
      heading: 'Build a mixed case',
      body: 'A balanced dozen for the season ahead',
      prompt: 'Help me build a mixed case of 12 Australian wines for autumn entertaining',
    },
  ],
};

const CATEGORIES = [
  {key: 'pairings', label: 'Pairings', icon: HeartIcon},
  {key: 'recommend', label: 'Find wine', icon: MagnifyingGlassIcon},
  {key: 'learn', label: 'Learn', icon: BookOpenIcon},
  {key: 'cellar', label: 'My cellar', icon: ArchiveBoxIcon},
] as const;

const MODE_OPTIONS = [
  {key: 'auto', label: 'Sommelier', icon: SparklesIcon},
  ...CATEGORIES,
  {key: 'beginner', label: 'Beginner', icon: AcademicCapIcon},
  {key: 'deep', label: 'Deep dive', icon: ClockIcon},
] as const;

const TOKEN_MODES: Record<string, string> = {
  beginner: '/beginner',
  deep: '/deep-dive',
};

type MentionItem = SearchableItem<{role: string}>;

const MENTION_ITEMS: MentionItem[] = [
  ...wines.slice(0, 5).map(w => ({
    id: w.slug,
    label: `${w.producer} ${w.name}`,
    auxiliaryData: {
      role: `${w.vintage} · ${TYPE_LABEL[w.type]}`,
    },
  })),
  ...regions.slice(0, 4).map(r => ({
    id: r.slug,
    label: r.name,
    auxiliaryData: {role: r.state},
  })),
  ...grapes.slice(0, 4).map(g => ({
    id: g.slug,
    label: g.name,
    auxiliaryData: {role: `${TYPE_LABEL[g.type]} grape`},
  })),
];

const COMMAND_ITEMS: SearchableItem<{description: string}>[] = [
  {
    id: 'pair',
    label: 'pair',
    auxiliaryData: {description: 'Suggest a food & wine match'},
  },
  {
    id: 'recommend',
    label: 'recommend',
    auxiliaryData: {description: 'Recommend a bottle to try'},
  },
  {
    id: 'compare',
    label: 'compare',
    auxiliaryData: {description: 'Compare two wines side by side'},
  },
  {
    id: 'explain',
    label: 'explain',
    auxiliaryData: {description: 'Define a wine term in plain English'},
  },
  {
    id: 'cellar',
    label: 'cellar',
    auxiliaryData: {description: 'Ask about wines in your cellar'},
  },
];

const mentionTrigger: ChatComposerTrigger = {
  character: '@',
  searchSource: createStaticSource(MENTION_ITEMS),
  renderItem: item => (
    <TypeaheadItem
      item={item}
      description={(item.auxiliaryData as {role: string})?.role}
    />
  ),
  onSelect: item => ({
    value: `@${item.id}`,
    label: item.label,
    variant: 'blue',
  }),
};

const commandTrigger: ChatComposerTrigger = {
  character: '/',
  searchSource: createStaticSource(COMMAND_ITEMS),
  renderItem: item => (
    <TypeaheadItem
      item={item}
      description={(item.auxiliaryData as {description: string})?.description}
    />
  ),
  onSelect: item => ({
    value: `/${item.label}`,
    label: `/${item.label}`,
    variant: 'yellow',
  }),
};

const composerTriggers = [mentionTrigger, commandTrigger];

export default function AIChatLandingPage() {
  const router = useRouter();
  const [mode, setMode] = useState<string | null>('auto');
  const [category, setCategory] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<string[]>([
    'barossa_shiraz.jpg',
    'dinner_menu.pdf',
  ]);
  const [isModeMenuOpen, setIsModeMenuOpen] = useState(false);
  const composerInputRef = useRef<ChatComposerInputHandle>(null);
  const shouldFocusComposerRef = useRef(false);
  const dictation = useChatDictation({inputRef: composerInputRef});

  const activeMode = MODE_OPTIONS.find(m => m.key === mode) ?? MODE_OPTIONS[0];
  const suggestions = category ? CATEGORY_SUGGESTIONS[category] : null;

  const syncComposerValue = () => {
    document.activeElement?.dispatchEvent(new Event('input', {bubbles: true}));
  };

  const goToChat = () => {
    router.push('/ai-chat');
  };

  const applySuggestion = (prompt: string) => {
    const input = composerInputRef.current;
    if (!input) {
      return;
    }
    input.focus();
    if (document.activeElement) {
      window.getSelection()?.selectAllChildren(document.activeElement);
    }
    input.insertText(prompt);
    syncComposerValue();
  };

  const insertMention = (item: MentionItem) => {
    const input = composerInputRef.current;
    if (!input) {
      return;
    }
    input.focus();
    if (document.activeElement) {
      const sel = window.getSelection();
      sel?.selectAllChildren(document.activeElement);
      sel?.collapseToEnd();
    }
    input.insertToken({
      value: `@${item.id}`,
      label: item.label,
      variant: 'blue',
    });
    syncComposerValue();
  };

  const insertModeToken = (label: string) => {
    composerInputRef.current?.focus();
    composerInputRef.current?.insertToken({
      value: label,
      label,
      variant: 'orange',
    });
    syncComposerValue();
  };

  return (
    <>
      <AppBar showBack backHref="/" />
      <Layout
        height="fill"
        contentWidth={720}
        padding={6}
        content={
          <LayoutContent>
            <VStack gap={8} vAlign="center" style={pageStyle}>
              <VStack gap={1}>
                <HStack gap={2} vAlign="center">
                  <Icon icon={SparklesIcon} size="md" color="accent" />
                  <Text type="large" as="h2">
                    Your AI sommelier
                  </Text>
                </HStack>
                <Text type="display-2" as="h1">
                  What shall we pour?
                </Text>
                <Text type="body" color="secondary">
                  Pairings, recommendations, and plain-English answers — no
                  snobbery required.
                </Text>
              </VStack>

              <ChatComposer
                onSubmit={goToChat}
                placeholder="Ask about pairings, regions, or what to buy…"
                input={
                  <ChatComposerInput
                    handleRef={composerInputRef}
                    triggers={composerTriggers}
                    style={composerInput}
                    onFiles={files =>
                      setAttachments(prev => [...prev, ...files.map(f => f.name)])
                    }
                  />
                }
                drawer={
                  attachments.length > 0 ? (
                    <ChatComposerDrawer count={attachments.length}>
                      {attachments.map(name => (
                        <Token
                          key={name}
                          label={name}
                          onRemove={() =>
                            setAttachments(prev => prev.filter(n => n !== name))
                          }
                        />
                      ))}
                    </ChatComposerDrawer>
                  ) : undefined
                }
                headerActions={
                  <DropdownMenu
                    button={{
                      label: 'Reference',
                      variant: 'ghost',
                      size: 'sm',
                      icon: <Icon icon={AtSymbolIcon} size="sm" />,
                      isIconOnly: true,
                    }}
                    hasChevron={false}
                    menuWidth={260}>
                    {MENTION_ITEMS.map(item => (
                      <DropdownMenuItem
                        key={item.id}
                        label={item.label}
                        description={item.auxiliaryData?.role}
                        onClick={() => insertMention(item)}
                      />
                    ))}
                  </DropdownMenu>
                }
                footerActions={
                  <>
                    <DropdownMenu
                      button={{
                        label: activeMode.label,
                        variant: 'ghost',
                        size: 'md',
                        icon: <Icon icon={activeMode.icon} size="sm" />,
                        children: activeMode.label,
                      }}
                      menuWidth={220}
                      isMenuOpen={isModeMenuOpen}
                      onOpenChange={isOpen => {
                        setIsModeMenuOpen(isOpen);
                        if (!isOpen && shouldFocusComposerRef.current) {
                          shouldFocusComposerRef.current = false;
                          setTimeout(() => composerInputRef.current?.focus(), 50);
                        }
                      }}
                      items={MODE_OPTIONS.flatMap(opt => {
                        const item = {
                          label: opt.label,
                          icon: opt.icon,
                          onClick: () => {
                            const tokenLabel = TOKEN_MODES[opt.key];
                            if (tokenLabel) {
                              insertModeToken(tokenLabel);
                              shouldFocusComposerRef.current = true;
                            } else {
                              setMode(opt.key);
                            }
                          },
                        };
                        return opt.key === 'beginner'
                          ? [{type: 'divider' as const}, item]
                          : [item];
                      })}
                    />
                    <DropdownMenu
                      button={{
                        label: 'Settings',
                        variant: 'ghost',
                        size: 'md',
                        icon: <Icon icon={Cog6ToothIcon} size="sm" />,
                        children: 'Settings',
                      }}
                      menuWidth={220}
                      items={[
                        {label: 'Beginner mode', onClick: () => {}},
                        {label: 'Tasting reminders', onClick: () => {}},
                        {label: 'About BYO somm', onClick: () => {}},
                      ]}
                    />
                  </>
                }
                sendActions={<ChatDictationButton dictation={dictation} />}
              />

              <VStack gap={6} style={categories}>
                <ToggleButtonGroup
                  label="Topic"
                  value={category}
                  onChange={setCategory}
                  size="lg">
                  {CATEGORIES.map(cat => (
                    <ToggleButton
                      key={cat.key}
                      value={cat.key}
                      label={cat.label}
                      icon={<Icon icon={cat.icon} size="sm" />}
                    />
                  ))}
                </ToggleButtonGroup>

                {suggestions && (
                  <Grid columns={{minWidth: 280}} gap={3}>
                    {suggestions.map(suggestion => (
                      <ClickableCard
                        key={suggestion.heading}
                        label={suggestion.heading}
                        variant="muted"
                        padding={3}
                        onClick={() => {
                          applySuggestion(suggestion.prompt);
                          setMode(category);
                        }}>
                        <VStack gap={0.5}>
                          <Heading level={4}>{suggestion.heading}</Heading>
                          <Text type="body" color="secondary" size="xsm">
                            {suggestion.body}
                          </Text>
                        </VStack>
                      </ClickableCard>
                    ))}
                  </Grid>
                )}

                {!category && (
                  <HStack gap={2} wrap="wrap" vAlign="center">
                    <Icon icon={MapPinIcon} size="sm" color="secondary" />
                    <Text type="supporting" color="secondary">
                      Tip: type @ to mention a wine, region, or grape from the
                      app
                    </Text>
                  </HStack>
                )}
              </VStack>
            </VStack>
          </LayoutContent>
        }
      />
    </>
  );
}
