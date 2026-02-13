
import Grid from '../ui/Grid';


const GridBlock = {
  label: 'Grid',
  fields: {
    columns: {
      type: 'number',
      label: 'Columns',
    },
    row: {
        type: 'number',
        label: 'Rows',
    },

    gap: {
      type: 'number',
      label: 'Gap (px)',
    },
    content: {
      type: 'slot',
      label: 'Content',
      
    },
  },

  render: ({
    columns = 2,
    gap = 4,
    row = 1,
    content: Content,
  }) => {
    return (
      <Grid
        columns={columns}
        row={row}
        gap={gap}
      >
         <Content 
        style={{
                display: "grid",
                gridTemplateColumns: ` repeat(${columns}, 1fr)`,
                gridTemplateRows: ` repeat(${row}, 1fr)`,
                gap: gap,}}
                /> 
                
      </Grid>
    );
  },
};

export default GridBlock;