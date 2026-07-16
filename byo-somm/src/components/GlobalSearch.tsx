'use client';

import {useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {CommandPalette} from '@astryxdesign/core/CommandPalette';
import {createStaticSource} from '@astryxdesign/core/Typeahead';
import {SearchIcon} from './icons';
import {searchItems, type SearchItem} from '@/data/searchIndex';

/**
 * Global search. The icon button in the app bar opens an Astryx
 * CommandPalette (⌘K-style) that searches every wine, region, grape and
 * glossary term in the app and navigates to the match.
 */
export function GlobalSearch() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const source = useMemo(
    () =>
      createStaticSource<SearchItem>(searchItems, {
        keywords: (item) => item.keywords,
      }),
    [],
  );

  const go = (item: SearchItem) => {
    setIsOpen(false);
    router.push(item.href);
  };

  return (
    <>
      <button
        type="button"
        className="byo-searchbtn"
        aria-label="Search"
        onClick={() => setIsOpen(true)}>
        <SearchIcon size={20} />
      </button>

      <CommandPalette<SearchItem>
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        searchSource={source}
        label="Search BYO somm"
        emptySearchText="No matches — try a wine, region, grape or term."
        renderItem={(item) => (
          <div
            className="byo-search-result"
            onClick={() => go(item)}
            role="presentation">
            <span className="byo-search-result-label">{item.label}</span>
            <span className="byo-search-result-group">
              {item.sublabel ? `${item.sublabel} · ` : ''}
              {item.group}
            </span>
          </div>
        )}
      />
    </>
  );
}
