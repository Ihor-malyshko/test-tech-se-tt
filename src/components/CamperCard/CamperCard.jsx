import Badge from '@/components/ui/Badge/Badge';
import Button from '@/components/ui/Button/Button';
import GrayBlock from '@/components/ui/GrayBlock/GrayBlock';
import Rating from '@/components/ui/Rating/Rating';
import { IconPin } from '@/components/icons/Icons';
import { formatPrice } from '@/utils/formatPrice';
import { getBadgeIcon, getCamperBadges } from '@/utils/camperHelpers';
import styles from './CamperCard.module.css';

export default function CamperCard({ camper }) {
  const badges = getCamperBadges(camper);
  const image = camper.gallery?.[0]?.thumb || camper.gallery?.[0]?.original;

  return (
    <GrayBlock>
      <article className={styles.card}>
        <img src={image} alt={camper.name} className={styles.image} />

        <div className={styles.content}>
          <div className={styles.topRow}>
            <h2 className={styles.title}>{camper.name}</h2>
            <span className={styles.price}>{formatPrice(camper.price)}</span>
          </div>

          <div className={styles.meta}>
            <Rating
              variant="compact"
              value={camper.rating}
              reviewCount={camper.reviews?.length || 0}
            />
            <span className={styles.location}>
              <IconPin className={styles.locationIcon} />
              {camper.location}
            </span>
          </div>

          <p className={styles.description}>{camper.description}</p>

          <div className={styles.footer}>
            <div className={styles.badges}>
              {badges.map((badge) => (
                <Badge key={badge} icon={getBadgeIcon(badge)}>
                  {badge}
                </Badge>
              ))}
            </div>

            <a
              href={`/catalog/${camper.id}`}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
            >
              <Button size="sm">Show more</Button>
            </a>
          </div>
        </div>
      </article>
    </GrayBlock>
  );
}
