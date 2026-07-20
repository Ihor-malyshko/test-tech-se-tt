import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FiltersSidebar from '@/components/FiltersSidebar/FiltersSidebar';
import CamperCard from '@/components/CamperCard/CamperCard';
import Button from '@/components/ui/Button/Button';
import { loadMoreCampers, searchCampers } from '@/app/campersSlice';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.campers);
  const hasMore = items.length < total;

  useEffect(() => {
    dispatch(searchCampers());
  }, [dispatch]);

  return (
    <section className={styles.page}>
      <FiltersSidebar />

      <div className={styles.listSection}>
        <ul className={styles.list}>
          {items.map((camper) => (
            <li key={camper.id}>
              <CamperCard camper={camper} />
            </li>
          ))}
        </ul>

        {hasMore && (
          <Button
            variant="secondary"
            className={styles.loadMore}
            onClick={() => dispatch(loadMoreCampers())}
          >
            Load More
          </Button>
        )}

        {!items.length && (
          <p className={styles.empty}>No campers found for selected filters.</p>
        )}
      </div>
    </section>
  );
}
