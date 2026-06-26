import {
  Html,
  Head,
  Font,
  Preview,
  Heading,
  Row,
  Section,
  Button,
} from "react-email";

interface VerificationEmailProps {
  username: string;
  otp: string;
}

export default function VerificationEmail({
  username,
  otp,
}: VerificationEmailProps) {
  return (
    <Html>
      <Head>
        <Title>Verify your email address</Title>
        <Font
          name="Roboto"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
        />
      </Head>
      <Preview>Here is your verification code: {otp}</Preview>
      <Section style={{ backgroundColor: "#f9f9f9", padding: "20px" }}>
        <Row>
          <Heading style={{ fontFamily: "Roboto, sans-serif", color: "#333" }}>
            Hello {username},
          </Heading>
        </Row>
        <Row>
          <p style={{ fontFamily: "Roboto, sans-serif", color: "#555" }}>
            Please use the following OTP to verify your email address:
          </p>
        </Row>
        <Row>
          <p
            style={{
              fontFamily: "Roboto, sans-serif",
              color: "#555",
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            {otp}
          </p>
        </Row>
        <Row>
          <Button
            style={{
              backgroundColor: "#007BFF",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "5px",
              textDecoration: "none",
            }}
          >
            Verify Email
          </Button>
        </Row>
      </Section>
    </Html>
  );
}
