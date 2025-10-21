import { registerLicense } from "@syncfusion/ej2-base";
import { GridComponent, Inject, RowDD } from "@syncfusion/ej2-react-grids";
import { User } from "./models/record";

registerLicense(import.meta.env.VITE_SYNCFUSION_API_KEY as string);

export default function App() {
    return (
        <main>
            <h1>Syncfusion</h1>
            <p>DataGrid component with drag-and-drop functionality</p>
            <GridComponent
                columns={[
                    { type: "checkbox", width: 50, allowEditing: false },
                    { field: "id", headerText: "id", isPrimaryKey: true, visible: false },
                    { field: "name", headerText: "Name", width: 100, allowEditing: false },
                    { field: "email", headerText: "Email", width: 150, allowEditing: false },
                    {
                        field: "age",
                        headerText: "Age",
                        width: 100,
                        format: { type: "date", format: "MM/dd/yyyy" },
                        allowEditing: false,
                    },
                ]}
                dataSource={[User.create(), User.create(), User.create(), User.create(), User.create()]}
                selectionSettings={{ type: "Multiple", checkboxOnly: true, persistSelection: true }}
                allowRowDragAndDrop={true}
            >
                <Inject services={[RowDD]} />
            </GridComponent>
        </main>
    );
}
