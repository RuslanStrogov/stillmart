<?php

/**
 * @file
 * Contains \Drupal\migrate_epn\Plugin\migrate\source\Product.
 */

namespace Drupal\migrate_epn\Plugin\migrate\source;

use Drupal\migrate\Plugin\migrate\source\SqlBase;
use Drupal\migrate\Row;

/**
 * Drupal 8 node from database.
 *
 * @MigrateSource(
 *   id = "product"
 * )
 */
class Product extends SqlBase
{

  public function query()
  {
    $query = $this->select('ruproduct', 'a')
      ->fields('a', array('id', 'name', 'price'));
    return $query;
  }

  public function fields()
  {
    $fields = array(
      'id' => $this->t('ID'),
      'name' => $this->t('Product name'),
      'price' => $this->t('Product price'),
      'tags' => $this->t('Product tags'),
      'image_url' => $this->t('Product image_url')
    );
    return $fields;
  }

  public function getIds()
  {
    return array(
      'id' => array(
        'type' => 'string',
        'alias' => 'a',
      ),
    );
  }

  public function prepareRow(Row $row)
  {
    if (parent::prepareRow($row) === FALSE) {
      return FALSE;
    }

    $image_url = array();
    $content_id = $row->getSourceProperty('id');
    if (!empty($content_id)) {
      $image_url = $this->select('ruimages', 'f')
        ->fields('f', array('picture'))
        ->condition('id', $content_id)
        ->execute()
        ->fetchCol();
    }

    $row->setSourceProperty('image_url', $image_url);


    $result_tags = array();
    $tags = explode(" ", $row->getSourceProperty('name'));
    foreach ($tags as $tag) {
      $badSymbols = array("[", "]", ",", "'", '"', "(", ")", "!", ".", " ");
      $tag = mb_strtolower(str_replace($badSymbols, "", $tag));
      if (strlen($tag) > 1) {
        array_push($result_tags, $tag);
      }
    }
    //Get query
    $query = \Drupal::entityQuery('taxonomy_term')
      ->condition('vid', "product_tags");
    $group = $query->orConditionGroup()
      ->condition('name', $result_tags, 'IN');
    $terms = $query->condition($group)->execute();
    //Set tags
    $row->setSourceProperty('tags', $terms);

    return parent::prepareRow($row);

  }

}