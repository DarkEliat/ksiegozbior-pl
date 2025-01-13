import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Box, Heading, IconButton, Input, Stack, Text } from '@chakra-ui/react';
import { FaGoogle } from 'react-icons/fa';

import { Button } from '@components/ui/button';
import { Field } from '@components/ui/field';

import { loginWithEmail, loginWithGoogle } from '@db/users';

export default function Login()
{
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit_LoginWithEmail = handleSubmit(async ({ email, password }) => await loginWithEmail(email, password));
  const onSubmit_LoginWithGoogle = async () => await loginWithGoogle();

  return (
    <form>
      <Stack gap="4" align="flex-start" maxWidth="sm">
        <Heading size="5xl">Logowanie</Heading>

        <Field label="E-mail:" invalid={!!errors.email} errorText={errors.email?.message}>
          <Input {...register('email', { required: 'E-mail jest wymagany' })} variant="outline" borderColor="black" />
        </Field>

        <Field label="Hasło:" invalid={!!errors.password} errorText={errors.password?.message}>
          <Input
            {...register('password', { required: 'Hasło jest wymagane' })}
            variant="outline"
            type="password"
            borderColor="black"
          />
        </Field>

        <Button
          onClick={onSubmit_LoginWithEmail}
          color="white"
          backgroundColor="gray.600"
          size="lg"
          variant="outline"
          padding="10px"
          marginTop="3"
          _hover={{ backgroundColor: 'gray.500' }}
        >
          Zaloguj się!
        </Button>

        <Text>
          Nie masz konta?{' '}
          <Box as="span" color="blue.500" fontWeight="bold" textDecoration="underline" _hover={{ color: 'blue.700' }}>
            <Link to="/register">Zarejestruj się z użyciem maila!</Link>
          </Box>
        </Text>

        <IconButton
          onClick={onSubmit_LoginWithGoogle}
          color="white"
          backgroundColor="gray.600"
          size="lg"
          variant="outline"
          padding="10px"
          marginTop="3"
          _hover={{ backgroundColor: 'gray.500' }}
        >
          <FaGoogle />
          Zaloguj się za pomocą Google
        </IconButton>
      </Stack>
    </form>
  );
}
