import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getCamperById } from '@/api/campers';
import { toggleFavorite } from '@/app/campersSlice';
import Badge from '@/components/ui/Badge/Badge';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Rating from '@/components/ui/Rating/Rating';
import Loader from '@/components/Loader/Loader';
import { IconHeart, IconPin } from '@/components/icons/Icons';
import { formatPrice } from '@/utils/formatPrice';
import {
  getCamperFeatureBadges,
  getVehicleDetails,
} from '@/utils/camperHelpers';
import styles from './DetailsPage.module.css';

const TABS = {
  features: 'Features',
  reviews: 'Reviews',
};

function ReviewStars({ value }) {
  return (
    <div className={styles.reviewStars}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={index < value ? styles.reviewStarFilled : styles.reviewStar}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function DetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const isFavorite = useSelector((state) => state.campers.favorites.includes(id));

  const [camper, setCamper] = useState(null);
  const [status, setStatus] = useState('loading');
  const [activeTab, setActiveTab] = useState('features');
  const [selectedImage, setSelectedImage] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    date: '',
    comment: '',
  });
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchCamper() {
      setStatus('loading');

      try {
        const data = await getCamperById(id);

        if (!cancelled) {
          setCamper(data);
          setSelectedImage(0);
          setStatus('succeeded');
        }
      } catch {
        if (!cancelled) {
          setCamper(null);
          setStatus('failed');
        }
      }
    }

    fetchCamper();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === 'loading') {
    return <Loader />;
  }

  if (status === 'failed' || !camper) {
    return (
      <section className={styles.page}>
        <p className={styles.errorMessage}>Camper not found. Please try another listing.</p>
      </section>
    );
  }

  const badges = getCamperFeatureBadges(camper);
  const vehicleDetails = getVehicleDetails(camper);
  const gallery = camper.gallery || [];
  const mainImage =
    gallery[selectedImage]?.original ||
    gallery[selectedImage]?.thumb ||
    gallery[0]?.original;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validateForm() {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Name is required';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Valid email is required';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    setNotification('Booking successful! We will contact you shortly.');
    setForm({ name: '', email: '', date: '', comment: '' });
    setErrors({});
  }

  return (
    <section className={styles.page}>
      {notification && (
        <div className={styles.notification} role="status">
          {notification}
          <button
            type="button"
            className={styles.notificationClose}
            aria-label="Close notification"
            onClick={() => setNotification('')}
          >
            ×
          </button>
        </div>
      )}

      <div className={styles.header}>
        <div className={styles.headerMain}>
          <h1 className={styles.title}>{camper.name}</h1>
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
        </div>

        <div className={styles.priceBlock}>
          <span className={styles.price}>{formatPrice(camper.price)}</span>
          <button
            type="button"
            className={`${styles.favorite} ${isFavorite ? styles.favoriteActive : ''}`}
            aria-label="Add to favorites"
            onClick={() => dispatch(toggleFavorite(id))}
          >
            <IconHeart className={styles.heartIcon} />
          </button>
        </div>
      </div>

      {gallery.length > 0 && (
        <div className={styles.gallery}>
          <img src={mainImage} alt={camper.name} className={styles.mainImage} />

          <div className={styles.thumbs}>
            {gallery.slice(0, 3).map((image, index) => {
              const thumbSrc = image.thumb || image.original;

              return (
                <button
                  key={thumbSrc}
                  type="button"
                  className={`${styles.thumbButton} ${
                    selectedImage === index ? styles.thumbActive : ''
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={thumbSrc} alt="" className={styles.thumbImage} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className={styles.description}>{camper.description}</p>

      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.tabs} role="tablist">
            {Object.entries(TABS).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                className={`${styles.tab} ${activeTab === key ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === 'features' && (
            <div className={styles.tabPanel}>
              <div className={styles.badges}>
                {badges.map((badge) => (
                  <Badge key={badge}>{badge}</Badge>
                ))}
              </div>

              <dl className={styles.vehicleGrid}>
                {vehicleDetails.map(({ label, value }) => (
                  <div key={label} className={styles.vehicleItem}>
                    <dt className={styles.vehicleLabel}>{label}</dt>
                    <dd className={styles.vehicleValue}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeTab === 'reviews' && (
            <ul className={styles.reviews}>
              {(camper.reviews || []).map((review) => (
                <li key={`${review.reviewer_name}-${review.comment.slice(0, 20)}`} className={styles.review}>
                  <div className={styles.avatar}>{getInitials(review.reviewer_name)}</div>
                  <div className={styles.reviewBody}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewerName}>{review.reviewer_name}</span>
                      <ReviewStars value={review.reviewer_rating} />
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className={styles.bookingCard}>
          <h2 className={styles.bookingTitle}>Book your camper now</h2>
          <p className={styles.bookingSubtitle}>Stay connected! We are always ready to help you.</p>

          <form className={styles.bookingForm} onSubmit={handleSubmit} noValidate>
            <Input
              label="Name"
              name="name"
              value={form.name}
              error={errors.name}
              onChange={handleChange}
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              error={errors.email}
              onChange={handleChange}
            />
            <Input
              label="Booking date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
            <div className={styles.textareaField}>
              <label className={styles.textareaLabel} htmlFor="comment">
                Comment
              </label>
              <textarea
                id="comment"
                name="comment"
                className={styles.textarea}
                rows={4}
                value={form.comment}
                onChange={handleChange}
              />
            </div>
            <Button type="submit" className={styles.submitButton}>
              Send
            </Button>
          </form>
        </aside>
      </div>
    </section>
  );
}
