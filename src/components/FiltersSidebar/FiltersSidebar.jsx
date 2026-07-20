import { useDispatch, useSelector } from 'react-redux';
import Input from '@/components/ui/Input/Input';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import Radio from '@/components/ui/Radio/Radio';
import Button from '@/components/ui/Button/Button';
import { EQUIPMENT_FILTERS, VEHICLE_TYPES } from '@/constants/filters';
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
        placeholder="Kyiv, Ukraine"
        value={location}
        onChange={(event) => dispatch(setLocation(event.target.value))}
      />

      <div className={styles.group}>
        <h2 className={styles.groupTitle}>Filters</h2>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Vehicle equipment</h3>
          <div className={styles.checkboxList}>
            {EQUIPMENT_FILTERS.map(({ key, label }) => (
              <Checkbox
                key={key}
                label={label}
                checked={equipment.includes(key)}
                onChange={() => dispatch(toggleEquipment(key))}
              />
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Vehicle type</h3>
          <div className={styles.radioList}>
            {VEHICLE_TYPES.map(({ value, label }) => (
              <Radio
                key={value}
                name="vehicleType"
                label={label}
                value={value}
                checked={form === value}
                onChange={() => dispatch(setForm(value))}
              />
            ))}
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
