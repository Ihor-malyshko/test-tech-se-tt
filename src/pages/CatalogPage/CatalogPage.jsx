import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FiltersSidebar from '@/components/FiltersSidebar/FiltersSidebar';
import CamperCard from '@/components/CamperCard/CamperCard';
import Loader from '@/components/Loader/Loader';
import EmptyState from '@/components/EmptyState/EmptyState';
import Button from '@/components/ui/Button/Button';
import { loadMoreCampers, searchCampers } from '@/app/campersSlice';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, total, status } = useSelector((state) => state.campers);
  const isLoading = status === 'loading';
  const hasMore = items.length < total;
  const showEmpty = status === 'succeeded' && !items.length;

  useEffect(() => {
    dispatch(searchCampers());
  }, [dispatch]);

  return (
    <section className={styles.page}>
      <FiltersSidebar />

      <div className={styles.listSection}>
        {showEmpty && <EmptyState />}

        {!showEmpty && (
          <div className={styles.listWrapper}>
            {isLoading && <Loader />}

            <ul className={styles.list}>
              {items.map((camper) => (
                <li key={camper.id}>
                  <CamperCard camper={camper} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasMore && !isLoading && (
          <Button
            variant="secondary"
            className={styles.loadMore}
            onClick={() => dispatch(loadMoreCampers())}
          >
            Load More
          </Button>
        )}
      </div>
    </section>
  );
}
