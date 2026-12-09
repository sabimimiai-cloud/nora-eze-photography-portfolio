import { useState } from 'react';
import { Expand } from 'lucide-react';
import {
  CollectionCategory,
  CONCEPT_PROJECTS,
  ConceptProject,
  ProjectImage,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface PortfolioGalleryProps {
  onOpenLightbox: (imageId: string) => void;
}

const FILTER_TABS: { id: CollectionCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'weddings', label: 'Weddings and Bridal' },
  { id: 'events', label: 'Birthdays and Events' },
  { id: 'portraits', label: 'Family and Portraits' },
  { id: 'brand', label: 'Commercial Work' },
];

export function PortfolioGallery({ onOpenLightbox }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('all');

  const visibleProjects =
    activeCategory === 'all'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((project) => project.category === activeCategory);

  const byId = (id: string) => visibleProjects.find((p) => p.id === id);

  const chikaEmeka = byId('chika-emeka');
  const toluFemi = byId('tolu-femi');
  const zainabMalik = byId('zainab-malik');
  const seyiTobi = byId('seyi-tobi');
  const modernNigerianBride = byId('modern-nigerian-bride');
  const amaka30th = byId('amaka-30th');
  const adeyemiFamily = byId('adeyemi-family');
  const milestonesBranding = byId('milestones-branding');
  const theLagosEdit = byId('the-lagos-edit');
  const omalichaBeauty = byId('omalicha-beauty');
  const sundayTable = byId('sunday-table');

  const hasSupportingBrandProjects = Boolean(
    theLagosEdit || omalichaBeauty || sundayTable,
  );

  return (
    <section
      id="portfolio"
      className="scroll-mt-16 py-16 sm:py-28 bg-[#F5F2EC] text-[#171717] border-b border-[#D9D3C9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 border-b border-[#D9D3C9]">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.16em] text-[#747765] mb-3">
              Selected Work, Concept Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.015em]">
              Weddings, Celebrations and Family Stories
            </h2>
          </div>

          <p className="text-sm text-[#171717]/80 max-w-md leading-relaxed">
            Take a look at these concept stories to see how I photograph traditional weddings, white weddings, birthdays and family sessions. You can also see examples of my fashion, beauty and restaurant work.
          </p>
        </div>

        {/* Category Filters — wraps cleanly inside 320px+ mobile containers */}
        <div
          role="tablist"
          aria-label="Filter photography projects"
          className="flex flex-wrap items-center gap-2 py-7 max-w-full"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 sm:px-4 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.12em] font-medium text-left max-w-full whitespace-normal sm:whitespace-nowrap transition-colors duration-150 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#171717] text-[#F5F2EC] border-[#171717]'
                    : 'bg-transparent text-[#171717]/80 border-[#D9D3C9] hover:border-[#171717] hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Primary Weddings, Celebrations & Family Galleries */}
        <div className="divide-y divide-[#D9D3C9]/85">
          {/* 1. Chika & Emeka — Igbo Traditional Wedding, Lagos */}
          {chikaEmeka && (
            <article aria-label={chikaEmeka.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={chikaEmeka} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
                <div className="lg:col-span-7 min-w-0">
                  <PhotoTile
                    photo={chikaEmeka.leadPhoto}
                    title={chikaEmeka.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                {chikaEmeka.supportingPhotos?.[0] && (
                  <div className="lg:col-span-5 min-w-0 lg:pt-8">
                    <PhotoTile
                      photo={chikaEmeka.supportingPhotos[0]}
                      title={chikaEmeka.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
              </div>
              {chikaEmeka.editorialNote && (
                <p className="mt-4 text-sm text-[#171717]/80 max-w-2xl leading-relaxed">
                  {chikaEmeka.editorialNote}
                </p>
              )}
            </article>
          )}

          {/* 2. Tolu & Femi — Yoruba Traditional Wedding, Lagos */}
          {toluFemi && (
            <article aria-label={toluFemi.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={toluFemi} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
                <div className="lg:col-span-7 min-w-0">
                  <PhotoTile
                    photo={toluFemi.leadPhoto}
                    title={toluFemi.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                {toluFemi.supportingPhotos?.[0] && (
                  <div className="lg:col-span-5 min-w-0 lg:pt-8">
                    <PhotoTile
                      photo={toluFemi.supportingPhotos[0]}
                      title={toluFemi.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
                {toluFemi.supportingPhotos?.[1] && (
                  <div className="lg:col-span-8 lg:col-start-5 min-w-0">
                    <PhotoTile
                      photo={toluFemi.supportingPhotos[1]}
                      title={toluFemi.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
              </div>
              {toluFemi.editorialNote && (
                <p className="mt-4 text-sm text-[#171717]/80 max-w-2xl leading-relaxed">
                  {toluFemi.editorialNote}
                </p>
              )}
            </article>
          )}

          {/* 3. Zainab & Malik — White Wedding, Abuja */}
          {zainabMalik && (
            <article aria-label={zainabMalik.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={zainabMalik} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
                <div className="lg:col-span-7 min-w-0">
                  <PhotoTile
                    photo={zainabMalik.leadPhoto}
                    title={zainabMalik.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                  {zainabMalik.editorialNote && (
                    <p className="mt-5 text-sm text-[#171717]/80 max-w-xl leading-relaxed">
                      {zainabMalik.editorialNote}
                    </p>
                  )}
                </div>
                {zainabMalik.supportingPhotos?.[0] && (
                  <div className="lg:col-span-5 min-w-0">
                    <PhotoTile
                      photo={zainabMalik.supportingPhotos[0]}
                      title={zainabMalik.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
                {zainabMalik.supportingPhotos?.[1] && (
                  <div className="lg:col-span-6 min-w-0 lg:mt-2">
                    <PhotoTile
                      photo={zainabMalik.supportingPhotos[1]}
                      title={zainabMalik.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
              </div>
            </article>
          )}

          {/* 4. Seyi & Tobi — Pre-Wedding Portraits, Lagos */}
          {seyiTobi && (
            <article aria-label={seyiTobi.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={seyiTobi} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-5 items-center">
                <div className="lg:col-span-8 min-w-0">
                  <PhotoTile
                    photo={seyiTobi.leadPhoto}
                    title={seyiTobi.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                <div className="lg:col-span-4 min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#747765] mb-3">
                    Victoria Island, Lagos
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-[#171717] leading-snug mb-4">
                    You do not have to know how to pose.
                  </p>
                  <p className="text-sm text-[#171717]/80 leading-relaxed">
                    {seyiTobi.editorialNote}
                  </p>
                </div>
              </div>
            </article>
          )}

          {/* 5. The Modern Nigerian Bride — Bridal Portraits, Lagos */}
          {modernNigerianBride && (
            <article aria-label={modernNigerianBride.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={modernNigerianBride} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-5 items-center">
                <div className="lg:col-span-5 min-w-0">
                  <PhotoTile
                    photo={modernNigerianBride.leadPhoto}
                    title={modernNigerianBride.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                <div className="lg:col-span-6 lg:col-start-7 min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#747765] mb-3">
                    Wedding Morning, Lagos
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-[#171717] leading-snug mb-4">
                    Ten quiet minutes before the celebration begins.
                  </p>
                  <p className="text-sm text-[#171717]/80 leading-relaxed">
                    {modernNigerianBride.editorialNote}
                  </p>
                </div>
              </div>
            </article>
          )}

          {/* 6. Amaka's 30th — Birthday Celebration, Port Harcourt */}
          {amaka30th && (
            <article aria-label={amaka30th.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={amaka30th} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-end">
                <div className="lg:col-span-7 min-w-0">
                  <PhotoTile
                    photo={amaka30th.leadPhoto}
                    title={amaka30th.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                {amaka30th.supportingPhotos?.[0] && (
                  <div className="lg:col-span-5 min-w-0">
                    <PhotoTile
                      photo={amaka30th.supportingPhotos[0]}
                      title={amaka30th.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
              </div>
              {amaka30th.editorialNote && (
                <p className="mt-4 text-sm text-[#171717]/80 max-w-2xl leading-relaxed">
                  {amaka30th.editorialNote}
                </p>
              )}
            </article>
          )}

          {/* 7. The Adeyemi Family — Family Portraits, Lagos */}
          {adeyemiFamily && (
            <article aria-label={adeyemiFamily.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={adeyemiFamily} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-5 items-center">
                <div className="lg:col-span-7 min-w-0">
                  <PhotoTile
                    photo={adeyemiFamily.leadPhoto}
                    title={adeyemiFamily.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                <div className="lg:col-span-5 min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#747765] mb-3">
                    Home Session, Lagos
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-[#171717] leading-snug mb-4">
                    Real family moments right inside your home.
                  </p>
                  <p className="text-sm text-[#171717]/80 leading-relaxed">
                    {adeyemiFamily.editorialNote}
                  </p>
                </div>
              </div>
            </article>
          )}

          {/* 8. Graduations, Founders & Personal Portraits — Lagos */}
          {milestonesBranding && (
            <article aria-label={milestonesBranding.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={milestonesBranding} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-5 items-end">
                <div className="min-w-0">
                  <PhotoTile
                    photo={milestonesBranding.leadPhoto}
                    title={milestonesBranding.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                {milestonesBranding.supportingPhotos?.map((photo) => (
                  <div key={photo.id} className="min-w-0">
                    <PhotoTile
                      photo={photo}
                      title={milestonesBranding.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                ))}
              </div>
              {milestonesBranding.editorialNote && (
                <p className="mt-4 text-sm text-[#171717]/80 max-w-2xl leading-relaxed">
                  {milestonesBranding.editorialNote}
                </p>
              )}
            </article>
          )}

          {/* Supporting Commercial, Fashion & Beauty Divider when viewing All Work */}
          {activeCategory === 'all' && hasSupportingBrandProjects && (
            <div className="pt-14 sm:pt-20 pb-2">
              <p className="text-xs uppercase tracking-[0.18em] text-[#747765] mb-2">
                Commercial Work
              </p>
              <h3 className="font-serif text-2xl sm:text-4xl font-normal text-[#171717] mb-2">
                Fashion, Beauty and Restaurant Shoots
              </h3>
              <p className="text-sm text-[#171717]/80 max-w-xl leading-relaxed">
                Alongside weddings and family celebrations, I also photograph fashion lookbooks, beauty campaigns and restaurant menus.
              </p>
            </div>
          )}

          {/* 9. The Lagos Edit — Nigerian Fashion Editorial */}
          {theLagosEdit && (
            <article aria-label={theLagosEdit.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={theLagosEdit} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-end">
                <div className="lg:col-span-6 min-w-0">
                  <PhotoTile
                    photo={theLagosEdit.leadPhoto}
                    title={theLagosEdit.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                {theLagosEdit.supportingPhotos?.[0] && (
                  <div className="lg:col-span-6 min-w-0">
                    <PhotoTile
                      photo={theLagosEdit.supportingPhotos[0]}
                      title={theLagosEdit.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
              </div>
              {theLagosEdit.editorialNote && (
                <p className="mt-4 text-sm text-[#171717]/80 max-w-2xl leading-relaxed">
                  {theLagosEdit.editorialNote}
                </p>
              )}
            </article>
          )}

          {/* 10. Ọmalicha Beauty — Skincare & Product Campaign, Nigeria */}
          {omalichaBeauty && (
            <article aria-label={omalichaBeauty.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={omalichaBeauty} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
                <div className="lg:col-span-7 min-w-0">
                  <PhotoTile
                    photo={omalichaBeauty.leadPhoto}
                    title={omalichaBeauty.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                {omalichaBeauty.supportingPhotos?.[0] && (
                  <div className="lg:col-span-5 min-w-0">
                    <PhotoTile
                      photo={omalichaBeauty.supportingPhotos[0]}
                      title={omalichaBeauty.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
              </div>
              {omalichaBeauty.editorialNote && (
                <p className="mt-4 text-sm text-[#171717]/80 max-w-2xl leading-relaxed">
                  {omalichaBeauty.editorialNote}
                </p>
              )}
            </article>
          )}

          {/* 11. The Sunday Table — Food & Restaurant Photography, Lagos */}
          {sundayTable && (
            <article aria-label={sundayTable.title} className="py-10 sm:py-16 first:pt-2 last:pb-0">
              <ProjectCaption project={sundayTable} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5">
                <div className="lg:col-span-6 min-w-0">
                  <PhotoTile
                    photo={sundayTable.leadPhoto}
                    title={sundayTable.title}
                    onOpenLightbox={onOpenLightbox}
                  />
                </div>
                {sundayTable.supportingPhotos?.[0] && (
                  <div className="lg:col-span-6 min-w-0">
                    <PhotoTile
                      photo={sundayTable.supportingPhotos[0]}
                      title={sundayTable.title}
                      onOpenLightbox={onOpenLightbox}
                    />
                  </div>
                )}
              </div>
              {sundayTable.editorialNote && (
                <p className="mt-4 text-sm text-[#171717]/80 max-w-2xl leading-relaxed">
                  {sundayTable.editorialNote}
                </p>
              )}
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCaption({ project }: { project: ConceptProject }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#D9D3C9]/80 min-w-0">
      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#171717] min-w-0">
        {project.title}
      </h3>
      <span className="text-[11px] sm:text-xs uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#747765] leading-relaxed">
        {project.categoryLabel} <span aria-hidden="true" className="mx-1.5 text-[#A7835B]">·</span> {project.conceptLabel}
      </span>
    </div>
  );
}

interface PhotoTileProps {
  photo: ProjectImage;
  title: string;
  onOpenLightbox: (imageId: string) => void;
  className?: string;
}

function PhotoTile({
  photo,
  title,
  onOpenLightbox,
  className = '',
}: PhotoTileProps) {
  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => onOpenLightbox(photo.id)}
        aria-label={`View ${title} photograph in lightbox`}
        className={`group relative block w-full overflow-hidden bg-[#D9D3C9]/45 cursor-pointer ${photo.aspectClass}`}
      >
        <ResilientImage
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          fallbackTitle={title}
          className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-300 ease-out md:group-hover:scale-[1.02]`}
        />
        <span className="hidden md:inline-flex absolute bottom-3.5 right-3.5 items-center gap-2 bg-[#171717]/85 text-[#F5F2EC] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
          <Expand className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>View</span>
        </span>
      </button>
      {photo.momentCaption && (
        <p className="mt-2.5 text-xs uppercase tracking-[0.13em] text-[#747765]">
          {photo.momentCaption}
        </p>
      )}
    </div>
  );
}
