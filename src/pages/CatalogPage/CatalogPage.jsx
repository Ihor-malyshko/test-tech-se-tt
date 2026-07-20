import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FiltersSidebar from '@/components/FiltersSidebar/FiltersSidebar';
import CamperCard from '@/components/CamperCard/CamperCard';
import Loader from '@/components/Loader/Loader';
import MiniLoader from '@/components/MiniLoader/MiniLoader';
import EmptyState from '@/components/EmptyState/EmptyState';
import Button from '@/components/ui/Button/Button';
import { loadMoreCampers, searchCampers } from '@/app/campersSlice';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, total, status, isLoadingMore } = useSelector((state) => state.campers);
  const isInitialLoading = status === 'loading' && items.length === 0;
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
            {isInitialLoading && <Loader />}

            <ul className={styles.list}>
              {items.map((camper) => (
                <li key={camper.id}>
                  <CamperCard camper={camper} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {isLoadingMore && <MiniLoader />}

        {hasMore && !isLoadingMore && (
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
