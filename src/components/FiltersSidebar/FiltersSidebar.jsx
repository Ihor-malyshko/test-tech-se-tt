import { useDispatch, useSelector } from 'react-redux';
import Input from '@/components/ui/Input/Input';
import FilterButton from '@/components/ui/FilterButton/FilterButton';
import Button from '@/components/ui/Button/Button';
import { SIDEBAR_EQUIPMENT, VEHICLE_TYPES } from '@/constants/filters';
import { getFilterIcon, getTypeIcon } from '@/components/icons/iconMap';
import {
  searchCampers,
  setForm,
  setLocation,
  toggleEquipment,
} from '@/app/campersSlice';
import styles from './FiltersSidebar.module.css';

export default function FiltersSidebar() {
  const dispatch = useDispatch();
  const { location, form, equipment } = useSelector((state) => state.campers.filters);

  return (
    <aside className={styles.sidebar}>
      <Input
        label="Location"
        icon="pin"
        placeholder="Kyiv, Ukraine"
        value={location}
        onChange={(event) => dispatch(setLocation(event.target.value))}
      />

      <div className={styles.group}>
        <h2 className={styles.groupTitle}>Filters</h2>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Vehicle equipment</h3>
          <div className={styles.grid}>
            {SIDEBAR_EQUIPMENT.map(({ key, label }) => {
              const Icon = getFilterIcon(key);
              return (
                <FilterButton
                  key={key}
                  label={label}
                  icon={Icon}
                  active={equipment.includes(key)}
                  onClick={() => dispatch(toggleEquipment(key))}
                />
              );
            })}
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Vehicle type</h3>
          <div className={styles.typeGrid}>
            {VEHICLE_TYPES.map(({ value, label }) => {
              const Icon = getTypeIcon(value);
              return (
                <FilterButton
                  key={value}
                  label={label}
                  icon={Icon}
                  active={form === value}
                  onClick={() => dispatch(setForm(form === value ? '' : value))}
                />
              );
            })}
          </div>
        </div>
      </div>

      <Button
        className={styles.searchButton}
        onClick={() => dispatch(searchCampers())}
      >
        Search
      </Button>
    </aside>
  );
}
