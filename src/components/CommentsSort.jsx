import { FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';

export const CommentsSort = ({ sortBy, onChange }) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mr: '20px' }}>
      <FormControl size="small" sx={{ mb: 2, mt: 2, width: 220 }}>
        <InputLabel id="comments-sort-label">Сортировать</InputLabel>
        <Select
          labelId="comments-sort-label"
          value={sortBy}
          label="Сортировать"
          onChange={(e) => onChange(e.target.value)}
        >
          <MenuItem value="date">По дате</MenuItem>
          <MenuItem value="popular">По популярности</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};
