import { Modal, Form, Input, Button } from "antd";
import { useEffect } from "react";

const StudentForm = ({ open, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    } else {
      form.resetFields();
    }
  }, [initialValues, form]);

  const handleFinish = (values) => {
    onSubmit(values);
  };

  return (
    <Modal
      title={initialValues ? "Modifier étudiant" : "Ajouter étudiant"}
      open={open}
      onCancel={onCancel}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
      >
        <Form.Item
          label="Nom"
          name="nom"
          rules={[{ required: true, message: "Nom obligatoire" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Prénom"
          name="prenom"
          rules={[{ required: true, message: "Prénom obligatoire" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Email obligatoire" },
            { type: "email", message: "Email invalide" },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Filière"
          name="filiere"
          rules={[{ required: true, message: "Filière obligatoire" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Niveau"
          name="niveau"
          rules={[{ required: true, message: "Niveau obligatoire" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            {initialValues ? "Mettre à jour" : "Ajouter"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default StudentForm;
