import { useEffect, useState } from "react";
import { Table, Button, Space, Popconfirm, message } from "antd";
import StudentForm from "../components/StudentForm";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Charger la liste des étudiants
  const fetchStudents = async () => {
    try {
      const response = await getStudents();
      setStudents(response.data);
    } catch (error) {
      console.error(error);
      message.error("Impossible de charger les étudiants");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Ajouter ou modifier un étudiant
  const handleSubmit = async (data) => {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, data);
        message.success("Étudiant modifié avec succès");
      } else {
        await createStudent(data);
        message.success("Étudiant ajouté avec succès");
      }

      setOpen(false);
      setSelectedStudent(null);
      fetchStudents();
    } catch (error) {
      console.error(error);
      message.error("Une erreur est survenue");
    }
  };

  // Supprimer un étudiant
  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      message.success("Étudiant supprimé");
      fetchStudents();
    } catch (error) {
      console.error(error);
      message.error("Impossible de supprimer l'étudiant");
    }
  };

  // Colonnes du tableau
  const columns = [
    { title: "Nom", dataIndex: "nom" },
    { title: "Prénom", dataIndex: "prenom" },
    { title: "Email", dataIndex: "email" },
    { title: "Filière", dataIndex: "filiere" },
    { title: "Niveau", dataIndex: "niveau" },
    {
      title: "Actions",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setSelectedStudent(record);
              setOpen(true);
            }}
          >
            Modifier
          </Button>

          <Popconfirm
            title="Supprimer cet étudiant ?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger>
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "100vh",
        padding: "24px",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Button
        type="primary"
        onClick={() => {
          setSelectedStudent(null);
          setOpen(true);
        }}
        style={{ marginBottom: 24 }}
      >
        Ajouter un étudiant
      </Button>

      <div style={{ width: "100%", maxWidth: 1000 }}>
        <Table
          columns={columns}
          dataSource={students}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </div>

      <StudentForm
        open={open}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
        initialValues={selectedStudent}
      />
    </div>
  );
};

export default Students;
