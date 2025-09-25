import { formatFiles, Tree } from '@nx/devkit';
import { libraryGenerator } from '@nx/angular/generators';
import { LibGeneratorSchema } from './schema';

export async function libGenerator(
  tree: Tree,
  { scope, name, type }: LibGeneratorSchema
) {
  await libraryGenerator(tree, {
    directory: `libs/${scope}/${name}/${type}`,
    importPath: `@navtor-assignment/${scope}/${name}/${type}`,
    standalone: true,
    tags: `type:${type}`,
  });
  await formatFiles(tree);
}

export default libGenerator;
